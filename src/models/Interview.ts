import mongoose, { Schema, model, models } from 'mongoose';

const InterviewSchema = new Schema(
    {
        userId: {
            type: String,
            required: true,
        },
        title: {
            type: String,
            required: true,
        },
        type: {
            type: String, // Technical, Behavioral, Experience
            required: true,
        },
        jobPosition: {
            type: String,
        },
        jobDescription: {
            type: String,
        },
        candidateName: {
            type: String,
        },
        course: {
            type: String,
        },
        difficulty: {
            type: String, // Easy, Medium, Hard, or Auto-detected
        },
        techStack: {
            type: String,
        },
        status: {
            type: String,
            enum: ['Pending', 'In Progress', 'Completed'],
            default: 'Pending',
        },
        score: {
            type: Number,
            default: 0,
        },
        feedback: {
            type: Object, // Store JSON feedback
        },
        questions: [
            {
                question: String,
                answer: String,
                userAnswer: String,
                score: Number,
                feedback: String,
            }
        ],
    },
    { timestamps: true }
);

const Interview = models.Interview || model('Interview', InterviewSchema);

export default Interview;
