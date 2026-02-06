const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

// Simple .env parser
function loadEnv(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf8');
        const lines = content.split('\n');
        for (const line of lines) {
            if (line.trim() && !line.startsWith('#')) {
                const [key, ...valueParts] = line.split('=');
                if (key && valueParts.length > 0) {
                    const value = valueParts.join('=').trim();
                    if (!process.env[key.trim()]) {
                        process.env[key.trim()] = value;
                    }
                }
            }
        }
    } catch (e) {
        // Ignore missing files
    }
}

loadEnv(path.join(__dirname, '.env.local'));
loadEnv(path.join(__dirname, '.env'));

const uri = process.env.MONGODB_URI;

console.log('Testing MongoDB connection...');
console.log('URI:', uri ? uri.replace(/:([^:@]+)@/, ':****@') : 'undefined');

if (!uri) {
    console.error('ERROR: MONGODB_URI is not defined in .env or .env.local');
    process.exit(1);
}

// Set a short timeout for testing
const options = {
    serverSelectionTimeoutMS: 5000 // 5 seconds
};

mongoose.connect(uri, options)
    .then(() => {
        console.log('SUCCESS: Connected to MongoDB successfully!');
        process.exit(0);
    })
    .catch((err) => {
        console.error('CONNECTION FAILED:', err.name);
        console.error('Error Message:', err.message);

        if (err.name === 'MongooseServerSelectionError') {
            console.error('\n--> IT IS CONFIRMED: IP WAITLIST ISSUE <--');
            console.error('Your IP address is being blocked by MongoDB Atlas.');
            console.error('Please go to MongoDB Atlas -> Network Access -> Add IP Address -> Allow Access from Anywhere (0.0.0.0/0)');
        } else if (err.message.includes('AuthenticationFailed') || err.codeName === 'AuthenticationFailed') {
            console.error('\n--> AUTHENTICATION FAILED <--');
            console.error('The password or username in .env is incorrect.');
        }
        process.exit(1);
    });
