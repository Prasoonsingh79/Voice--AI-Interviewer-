import mongoose, { Schema, model, models } from 'mongoose';

const QuestionSchema = new Schema(
    {
        interviewId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Interview',
            required: true,
        },
        questionText: {
            type: String,
            required: true,
        },
        modelAnswer: {
            type: String,
            required: true,
        },
        userAnswer: {
            type: String,
        },
        userAudioUrl: {
            type: String,
        },
        aiFeedback: {
            type: String, // JSON or text
        },
        score: {
            type: Number,
        },
    },
    { timestamps: true }
);

const Question = models.Question || model('Question', QuestionSchema);

export default Question;
