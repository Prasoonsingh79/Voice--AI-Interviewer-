import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

export async function POST(req: NextRequest) {
    try {
        console.log('🔍 Extract Skills API called');

        const { jobDescription } = await req.json();

        if (!jobDescription) {
            console.error('❌ No job description provided');
            return NextResponse.json({ error: 'Job description is required' }, { status: 400 });
        }

        console.log('📝 Job description received:', jobDescription.substring(0, 100));

        if (!apiKey) {
            console.warn('⚠️ GEMINI_API_KEY not found, using fallback');
            const skills = extractSkillsSimple(jobDescription);
            console.log('✅ Fallback skills extracted:', skills);
            return NextResponse.json({ skills });
        }

        console.log('🤖 Using Gemini AI to extract skills...');

        // Use Gemini AI to extract skills
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

        const prompt = `
Extract all technical skills, technologies, tools, and competencies from the following job description.

Job Description:
${jobDescription}

Instructions:
1. Extract ONLY the specific skills, technologies, and tools mentioned
2. Include: programming languages, frameworks, libraries, databases, cloud platforms, tools, methodologies
3. Return a simple list of skills (one per line)
4. Be specific (e.g., "React" not "frontend framework")
5. Remove duplicates
6. Sort by importance/frequency mentioned

Examples of what to extract:
- Programming languages: JavaScript, Python, TypeScript, Java
- Frameworks: React, Node.js, Express, Django, Angular
- Databases: MongoDB, PostgreSQL, MySQL, Redis
- Cloud: AWS, Azure, GCP, S3, Lambda, EC2
- Tools: Docker, Kubernetes, Git, Jenkins, CI/CD
- Methodologies: Agile, Scrum, TDD, REST APIs

Output ONLY a JSON array of strings (no markdown, no explanations):
["skill1", "skill2", "skill3"]
        `.trim();

        console.log('📤 Sending request to Gemini API...');
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('📥 Gemini API response received:', text.substring(0, 200));

        // Clean up the response
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
        console.log('🧹 Cleaned text:', cleanText);

        const skills = JSON.parse(cleanText);
        console.log('✅ Skills extracted successfully:', skills);

        return NextResponse.json({ skills });

    } catch (error: any) {
        console.error('❌ Extract Skills Error Details:', {
            message: error.message,
            stack: error.stack,
            name: error.name
        });

        // Try fallback extraction
        try {
            const body = await req.json();
            const skills = extractSkillsSimple(body.jobDescription || '');
            console.log('✅ Using fallback extraction:', skills);
            return NextResponse.json({ skills });
        } catch (fallbackError: any) {
            console.error('❌ Fallback also failed:', fallbackError.message);
            return NextResponse.json({
                error: `Failed to extract skills: ${error.message}`,
                details: error.stack
            }, { status: 500 });
        }
    }
}

// Simple fallback skill extraction
function extractSkillsSimple(text: string): string[] {
    const commonSkills = [
        'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 'Go', 'Rust',
        'React', 'Angular', 'Vue', 'Node.js', 'Express', 'Django', 'Flask', 'Spring', 'Next.js',
        'MongoDB', 'PostgreSQL', 'MySQL', 'Redis', 'SQL', 'NoSQL',
        'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Git',
        'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum', 'TDD'
    ];

    const found: string[] = [];
    const lowerText = text.toLowerCase();

    for (const skill of commonSkills) {
        if (lowerText.includes(skill.toLowerCase())) {
            found.push(skill);
        }
    }

    return found.slice(0, 15); // Limit to 15 skills
}
