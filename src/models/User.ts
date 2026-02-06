import mongoose, { Schema, model, models } from 'mongoose';

const UserSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            // Optional because of OAuth (Google Login)
            required: false,
        },
        image: {
            type: String,
        },
        plan: {
            type: String,
            enum: ['Free', 'Pro', 'Premium'],
            default: 'Free',
        },
        customerId: {
            type: String, // Stripe Customer ID
        },
        credits: {
            type: Number,
            default: 3, // Free credits
        },
    },
    { timestamps: true }
);

const User = models.User || model('User', UserSchema);

export default User;
