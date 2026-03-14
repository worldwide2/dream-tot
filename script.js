// script.js — AI Dream Interpreter with Gemini API
import { GoogleGenerativeAI } from "https://esm.run/@google/generative-ai";

// ১. আপনার Gemini API Key এখানে বসান
const API_KEY = "AIzaSyCOxe_VstW4tYd-gyEhYd6Db0pi4RTpWdY"; 
const genAI = new GoogleGenerativeAI(API_KEY);

document.getElementById('dreamForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const dreamText = document.getElementById('dreamInput').value.trim();
    const style = document.getElementById('languageSelect').value;
    const resultDiv = document.getElementById('result');

    if (!dreamText) {
        resultDiv.innerHTML = '<p style="color: #ff9999;">দয়া করে স্বপ্নের বিবরণ লিখুন 🌙</p>';
        resultDiv.style.display = 'block';
        return;
    }

    resultDiv.innerHTML = '<p style="text-align:center;">Gemini AI বিশ্লেষণ করছে... <span style="font-size:1.5rem;">🌌💭</span></p>';
    resultDiv.style.display = 'block';

    let aiAnalysis = "";
    let errorMsg = "";

    try {
        // ২. মডেল কনফিগারেশন (Gemini 1.5 Flash দ্রুত এবং ফ্রি টায়ারে ভালো চলে)
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            systemInstruction: getSystemPrompt(style), // সিস্টেম প্রম্পট এখানে সেট করা হয়
        });

        const prompt = `স্বপ্ন: ${dreamText}\n\nএই স্বপ্নের বিশ্লেষণ করো।`;

        // ৩. সরাসরি জেনারেট করা
        const result = await model.generateContent(prompt);
        const response = await result.response;
        aiAnalysis = response.text();

    } catch (err) {
        console.error("Gemini API Error:", err);
        errorMsg = "দুঃখিত! Gemini AI-এর সাথে সংযোগ করতে সমস্যা হয়েছে।";
    }

    // ফলব্যাক অ্যানালাইসিস (আগের মতোই থাকছে)
    const fallback = getFallbackSymbols(dreamText);

    // ৪. ফাইনাল HTML আউটপুট
    let html = `
        <h2>✨ আপনার স্বপ্নের AI বিশ্লেষণ</h2>
        <div class="analysis-section">
            <h3>আপনার বর্ণিত স্বপ্ন:</h3>
            <p>${dreamText}</p>
        </div>
    `;

    if (aiAnalysis) {
        // Markdown কে সামান্য ফরম্যাট করার জন্য (যদি Gemini বোল্ড/লিস্ট ব্যবহার করে)
        const formattedAnalysis = aiAnalysis.replace(/\n/g, '<br>'); 
        html += `
            <div class="analysis-section" style="border-left: 5px solid #0ea5e9;">
                <h3>Gemini AI এর বিশ্লেষণ (${style === 'english' ? 'English' : 'বাংলা'}):</h3>
                <div style="line-height:1.6;">${formattedAnalysis}</div>
            </div>
        `;
    }

    if (errorMsg) {
        html += `<p style="color:#ff9999; font-weight:bold;">${errorMsg}</p>`;
    }

    if (fallback) {
        html += `
            <div class="analysis-section">
                <h3>সাধারণ প্রতীকের দ্রুত ব্যাখ্যা (Fallback):</h3>
                ${fallback}
            </div>
        `;
    }

    html += `
        <p style="text-align:center; margin-top:25px; opacity:0.8; font-size:0.95rem;">
            স্বপ্ন খুবই ব্যক্তিগত। এই ব্যাখ্যা শুধু সম্ভাব্য দৃষ্টিকোণ — আপনার জীবনের প্রেক্ষাপটে নিজে চিন্তা করুন 💭✨
        </p>
    `;

    resultDiv.innerHTML = html;
});

// ৫. System Prompt (Grok-এর মতোই থাকছে, শুধু Gemini-এর জন্য রিটার্ন হচ্ছে)
function getSystemPrompt(style) {
    const base = `তুমি একজন অত্যন্ত অভিজ্ঞ স্বপ্ন বিশ্লেষক। Freud, Jung, আধুনিক নিউরোসায়েন্স এবং বিভিন্ন সংস্কৃতির (বিশেষ করে বাঙালি/দক্ষিণ এশীয়) দৃষ্টিকোণ থেকে ব্যাখ্যা করবে। স্বপ্নের আবেগ, প্রতীক, গল্পের ধারা বিশ্লেষণ করো। সবসময় বলবে যে এটা সম্ভাব্য অর্থ — চূড়ান্ত সত্য নয়। উত্তর সুন্দর, সহানুভূতিশীল ও স্পষ্টভাবে দাও।`;

    if (style === "english") {
        return base + "\nসব উত্তর শুধু ইংরেজিতে দাও। Focus on psychological interpretation.";
    }
    if (style === "spiritual") {
        return base + "\nআধ্যাত্মিক দৃষ্টিকোণে বেশি জোর দাও — আত্মার বার্তা, কর্মফল, ঐশ্বরিক ইঙ্গিত ইত্যাদি। বাংলায় উত্তর দাও।";
    }
    if (style === "detailed") {
        return base + "\nখুব বিস্তারিত, ধাপে ধাপে ব্যাখ্যা করো। প্রতিটি প্রতীক, আবেগ, রঙ, সংখ্যা ভেঙে বোঝাও। বাংলায় উত্তর দাও।";
    }
    return base + "\nবাংলা সংস্কৃতি, লোকবিশ্বাস, শুভ-অশুভ + আধুনিক মনোবিজ্ঞান মিলিয়ে ব্যাখ্যা করো। বাংলায় উত্তর দাও।";
}

// ৬. Keyword-based Fallback
function getFallbackSymbols(dream) {
    const symbols = {
        falling: { bn: "পড়ে যাওয়া", meaning: "নিয়ন্ত্রণ হারানোর ভয় বা পরিবর্তনের চাপ" },
        flying: { bn: "উড়ে যাওয়া", meaning: "স্বাধীনতা বা উচ্চাকাঙ্ক্ষা" },
        teeth: { bn: "দাঁত পড়ে যাওয়া", meaning: "আত্মবিশ্বাসের অভাব বা ক্ষমতা হারানোর ভয়" },
        chased: { bn: "তাড়া খাওয়া", meaning: "কোনো সমস্যা এড়ানোর চেষ্টা" },
        death: { bn: "মৃত্যু", meaning: "পুরনো জীবনের সমাপ্তি, নতুন শুরু" }
    };
    const lower = dream.toLowerCase();
    let found = [];
    for (let key in symbols) {
        if (lower.includes(key) || lower.includes(symbols[key].bn)) {
            found.push(symbols[key]);
        }
    }
    if (found.length === 0) return "";
    let str = "";
    found.forEach(s => { str += `<p><strong>${s.bn} :</strong> ${s.meaning}</p>`; });
    return str;
}