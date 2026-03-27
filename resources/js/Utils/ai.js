import axios from 'axios';

export const aiService = {
    async generateContent(prompt, serviceType, systemPrompt = "You are a professional CV writing assistant.") {
        try {
            const response = await axios.post('/api/ai/generate', {
                prompt,
                system_prompt: systemPrompt,
                service_type: serviceType
            });

            return response.data.content;
        } catch (error) {
            console.error('AI Service Error:', error.response?.data || error.message);
            throw error;
        }
    },

    async improveSummary(currentSummary, targetJob) {
        const prompt = `Improve this CV summary for a ${targetJob} position: "${currentSummary}". Keep it professional, concise (under 300 characters), and impactful.`;
        return this.generateContent(prompt, 'resume_summary_improvement');
    },

    async suggestBulletPoints(jobTitle, experienceDescription) {
        const prompt = `Convert this work experience description into 3-5 professional, action-oriented bullet points for a ${jobTitle} role: "${experienceDescription}".`;
        return this.generateContent(prompt, 'resume_bullet_suggestions');
    },

    async generateCoverLetter(details) {
        const prompt = `Write a professional cover letter for the following details:
        Company: ${details.companyName}
        Recipient: ${details.recipientName}
        Job Title: ${details.jobTitle}
        Applicant Name: ${details.userName}
        
        The letter should be persuasive, professional, and highlight the applicant's suitability for the role. Return ONLY the letter body text.`;
        
        return this.generateContent(prompt, 'cover_letter_generation');
    }
};
