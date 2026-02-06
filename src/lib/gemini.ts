import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY;

export async function generateInterviewQuestions(
    interviewType: string,
    jobPosition: string,
    jobDescription: string,
    questionCount: string,
    skills: string[]
) {
    if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured. Please add it to your .env file.');
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                temperature: 1.0,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 8192,
                responseMimeType: "application/json"
            }
        });

        const timestamp = new Date().toISOString();
        const randomSeed = Math.random().toString(36).substring(7);

        // If skills are provided, use them. Otherwise, extract from job description
        const useProvidedSkills = skills && skills.length > 0;

        let prompt = '';

        if (useProvidedSkills) {
            // Use provided skills
            const skillsList = skills.join(', ');
            prompt = `
You are an expert technical interviewer. Generate ${questionCount} interview questions based on the following SPECIFIC SKILLS.

**Session ID:** ${randomSeed}
**Timestamp:** ${timestamp}

**Job Position:** ${jobPosition}
**Interview Type:** ${interviewType}

**SKILLS TO TEST:**
${skills.map((skill, i) => `${i + 1}. ${skill}`).join('\n')}

**INSTRUCTIONS:**
1. Generate ${questionCount} questions that test these specific skills
2. Each question must DIRECTLY test a specific skill
3. Make questions practical, scenario-based, and challenging
4. For ${interviewType} interviews, focus on relevant aspects

For each question, provide:
- questionText: The interview question
- modelAnswer: A comprehensive answer (3-4 sentences with technical details)

Output ONLY valid JSON array:
[{"questionText": "...", "modelAnswer": "..."}, ...]
            `.trim();
        } else {
            // Extract skills from job description
            prompt = `
You are an expert technical interviewer. Analyze the job description and generate ${questionCount} interview questions.

**Session ID:** ${randomSeed}
**Timestamp:** ${timestamp}

**Job Position:** ${jobPosition}

**Job Description:**
${jobDescription}

**Interview Type:** ${interviewType}

**INSTRUCTIONS:**
1. EXTRACT all technical skills, technologies, and tools from the job description
2. Generate ${questionCount} questions that test those specific skills
3. Each question should focus on ONE specific skill mentioned in the description
4. Make questions:
   - PRACTICAL and scenario-based
   - CHALLENGING and thought-provoking
   - SPECIFIC to the exact technologies mentioned
   - VARIED (debugging, design, implementation, best practices)

5. For ${interviewType} interviews:
   - If "Technical": Focus on coding, debugging, system design
   - If "Behavioral": Focus on how they've used these skills
   - If "Experience": Focus on specific projects with these skills

6. For each question, provide a comprehensive model answer (3-4 sentences) with:
   - Specific technical details
   - Best practices
   - Common pitfalls to avoid
   - Real-world considerations

**CRITICAL RULES:**
- Focus on SKILLS mentioned in the description, not generic questions
- Each question tests a DIFFERENT skill
- Be SPECIFIC - mention the exact technology/skill in the question
- Make it challenging - test deep understanding

Output ONLY valid JSON (no markdown) as an array:
[{"questionText": "question here", "modelAnswer": "detailed answer here"}, ...]

Generate ${questionCount} skill-specific questions NOW.
            `.trim();
        }

        console.log('📤 Sending request to Gemini API...');
        console.log('🎯 Mode:', useProvidedSkills ? 'Using provided skills' : 'Extracting from job description');

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log('✅ Gemini API Response received');

        // Cleanup markdown if present - kept for safety though simple parse works with JSON mode
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        const questions = JSON.parse(cleanText);

        // Verify we got unique questions
        console.log(`✅ Generated ${questions.length} questions`);

        return questions;
    } catch (error: any) {
        console.error("❌ AI Generation Error:", error);
        throw new Error(`Failed to generate questions: ${error.message || error}`);
    }
}

export async function generateInterviewFeedback(questions: any[]) {
    if (!apiKey) {
        throw new Error('GEMINI_API_KEY is not configured. Please add it to your .env file.');
    }

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            generationConfig: {
                temperature: 1.0,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 8192,
            }
        });

        const prompt = `
        Act as a very senior technical interviewer. Analyze the candidate's performance based on the provided data.
        
        Data: ${JSON.stringify(questions)}
        
        For each question, compare the 'userAnswer' against the 'modelAnswer' and general technical correctness.
        
        CRITICAL SCORING INSTRUCTIONS:
        1. Evaluate each answer individually and assign a score (0-10).
        2. If 'userAnswer' is empty or irrelevant, score is 0.
        3. A "Correct" answer is one with a score >= 5.
        4. CALCULATE 'overallScore' strictly as: (Sum of all question scores) / (Number of questions). Do not hallucinate a random score.
        5. Mention in the 'feedback' summary exactly how many questions were answered correctly (e.g., "You answered 3 out of 5 questions correctly").
        
        Provide a detailed evaluation in JSON format with:
        - overallScore (number 0-10, calcualted as average)
        - weakAreas (array of strings)
        - improvementSuggestions (array of strings)
        - technicalAccuracy (0-10)
        - communicationSkills (0-10)
        - feedback (string summary including the count of correct answers)
        - detailedFeedback (array of objects matching questions 1:1 with fields: "question", "feedback", "score")
        
        Return STRICT JSON only. Do not use Markdown code blocks.
        `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        console.log("Feedback Raw Response:", text);

        // Robust cleanup for standard text response
        const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();

        try {
            return JSON.parse(cleanText);
        } catch (e) {
            console.error("JSON Parse Error:", e);
            console.error("Failed Text:", cleanText);
            throw new Error("Failed to parse AI feedback response");
        }

    } catch (error: any) {
        console.error("Feedback Generation Error:", error);
        throw new Error(`Failed to generate feedback: ${error.message || error}`);
    }
}
