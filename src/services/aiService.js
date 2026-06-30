// Claude AI Integration Service

/**
 * Sends a chat prompt or structured system prompt to the Claude API.
 * Falls back to local smart-generation if API key is not present or if request fails.
 */
export const callClaude = async (messages, systemPrompt = '', apiKey = '') => {
  if (!apiKey) {
    // Return smart mock response
    return getMockResponse(messages, systemPrompt);
  }

  try {
    const formattedMessages = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'assistant',
      content: msg.content
    }));

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
        "dangerously-allow-html": "true", // to allow certain formats
        "anthropic-dangerously-allow-in-browser": "true"
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-6",
        max_tokens: 1000,
        system: systemPrompt,
        messages: formattedMessages
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.warn("Claude API call failed: ", errorText);
      throw new Error("API call failed");
    }

    const data = await response.json();
    return data.content[0].text;
  } catch (error) {
    console.error("Error calling Claude API, falling back to mock response:", error);
    // Return mock response as a safe fallback
    return getMockResponse(messages, systemPrompt) + "\n\n*(Note: Running in offline/fallback mode. AI Assistant is simulated)*";
  }
};

/**
 * Smart mock response generator based on keywords in conversation history.
 */
const getMockResponse = (messages, systemPrompt) => {
  const lastMessage = messages[messages.length - 1]?.content || '';
  const query = lastMessage.toLowerCase();

  // If this is a NIP Converter call (detected via the specific system/prompt format)
  if (systemPrompt.includes("Not In Placement") || query.includes("student profile")) {
    return generateMockNipPlan(lastMessage);
  }

  // If this is a test explanation call
  if (query.includes("explain my wrong answers") || query.includes("test score") || query.includes("wrong answer")) {
    return generateMockTestExplanation(lastMessage);
  }

  // Starter Prompts & General Chat Queries
  if (query.includes("tcs")) {
    return `### 🎯 Preparing for TCS NextStep
    
TCS recruitment (Ninja and Digital tracks) highly values foundational engineering skills and database management.

**Key Skills Required:**
* **Python / Java:** High proficiency in core programming.
* **SQL:** Advanced queries, joins, and indexing (Learn on [W3Schools SQL](https://www.w3schools.com/sql/)).
* **Docker:** Basic containerization concepts (Learn on [W3Schools Docker](https://www.w3schools.com/docker/)).
* **REST APIs:** Integration workflows (Learn on [GeeksforGeeks REST API](https://www.geeksforgeeks.org/rest-api-introduction/)).

**Action Plan:**
1. Master basic quantitative aptitude and verbal logic (crucial for TCS NQT round).
2. Take our **Aptitude Practice Test** right here on PlacePrep.
3. Keep your CGPA above **6.0** and clear any pending backlogs.

*Believe in your preparation, TCS drives rewards candidates who are solid with fundamentals! You've got this!*`;
  }

  if (query.includes("amazon")) {
    return `### 🚀 Preparing for Amazon SDE
    
Amazon SDE roles have a high bar and focus heavily on Data Structures, Algorithms, and System Design.

**Critical Requirements:**
* **Advanced DSA:** Trees, Graphs, Dynamic Programming, and Heap operations (Practice on [LeetCode](https://leetcode.com/) and [GeeksforGeeks DSA](https://www.geeksforgeeks.org/data-structures/)).
* **System Design:** Understanding microservices, load balancing, caching, and scalability (Study [GFG System Design](https://www.geeksforgeeks.org/system-design-tutorial/) and the *System Design Primer* on GitHub).
* **AWS Cloud:** Cloud fundamentals, IAM, S3, EC2 (Learn on [W3Schools AWS](https://www.w3schools.com/aws/)).

**Preparation Checklist:**
1. Solve 150+ LeetCode (Medium/Hard) questions.
2. Study Amazon's Leadership Principles (30% of the interview score is behavioral!).
3. Build at least one high-performance backend project demonstrating system scaling.

*Keep push scaling your limits every single day — consistency is key for FAANG drives!*`;
  }

  if (query.includes("backlog")) {
    return `### 📋 Handling Active Backlogs
    
Having a backlog is a temporary setback, not the end of the road. Let's create an action plan:

**Strategic Steps:**
1. **Prioritize Clearing It:** Register for the immediate supplementary or makeup examination. Make this your #1 priority.
2. **Target Eligible Companies:** Focus on companies that allow active backlogs. For example, **Wipro Elite** allows up to 1 active backlog during application.
3. **Build Outstanding Skills:** If your CGPA or backlog profile is weak, compensate by obtaining **verified skill badges** (like Test Verified or Institution Verified on React/Docker). This forces recruiters to look at your practical skills over transcripts.
4. **Build Portfolios:** Create 2-3 live projects on GitHub. A working product beats a mark sheet.

*Every tech giant has stories of developers who cleared backlogs and became core architects. Focus on what you can build today!*`;
  }

  if (query.includes("certification")) {
    return `### 🏆 Best Certifications for Placement Success
    
Certifications validate your learning and add massive weight to your resume. Here are the most valuable options:

**1. Cloud & DevOps (Highest Demand):**
* **AWS Certified Cloud Practitioner** (Excellent for Amazon, TCS, Infosys)
* **Docker Certified Associate (DCA)** (Highly valued for DevOps/Backend roles)

**2. Development & Databases:**
* **Oracle Certified Java Programmer (OCJP)**
* **MongoDB Certified Developer**
* **React Native / Frontend Specializations** on Coursera

**3. Next Steps on PlacePrep:**
* Go to the **Skill Badges** section on your dashboard.
* Upload your certificate screenshot to upgrade your badge status to **🟡 Certificate Uploaded**.
* Placement Officers will review your certificate and upgrade it to **✅ Institution Verified**, which automatically increases your company readiness scores.

*Boost your credentials step by step, and watch your profile stand out to recruiters!*`;
  }

  if (query.includes("30-day") || query.includes("plan")) {
    return `### 📅 30-Day Placement Preparation Plan
    
Here is a structured 4-week roadmap to get you placement-ready:

* **Week 1: Quantitative & Logical Aptitude**
  * Focus on percentages, ratios, time-speed-distance, and logical deduction.
  * Practice 15 aptitude questions daily. Use [GeeksforGeeks](https://www.geeksforgeeks.org/) for tricks.
  * Take the PlacePrep Aptitude practice test.
  * *Goal:* Clear the initial filtering test of any company.

* **Week 2: Core DSA & Database Fundamentals**
  * Revise Arrays, Linked Lists, Stacks, Queues, and basic SQL.
  * Solve 3 coding problems daily.
  * Revise SQL Joins and Aggregations on [W3Schools](https://www.w3schools.com/sql/).

* **Week 3: Projects & System Architecture**
  * Host your top projects on GitHub. Add a solid README.md.
  * Learn REST API concepts and basic Docker.
  * Learn System Design basics (monoliths vs microservices).

* **Week 4: Mock Interviews & Behavioral Prep**
  * Conduct peer-to-peer mock interviews.
  * Prepare STAR method answers for standard HR questions (Situation, Task, Action, Result).
  * Update your resume and upload certificates on PlacePrep.

*Every single day of practice puts you ahead of hundreds of other candidates. Keep your focus high!*`;
  }

  // Default response
  return `### Hello! I am your PlacePrep AI Coach 🤖
  
I am here to guide you through your placement journey. Ask me about:
* Preparation guides for specific companies (TCS, Infosys, Amazon, Wipro, Google, etc.)
* Resource links for key skills like **Docker, System Design, REST APIs, and DSA**
* Step-by-step guidance to clear your backlogs or handle CGPA criteria
* Certifications and how to get your badges verified

**Recommended starting points:**
* *Check out our learning links for W3Schools, GeeksforGeeks, and LeetCode in your dashboard's Skill Gap report.*
* *Take an Aptitude or Technical Practice test to verify your skills.*

*What company are you targeting next? Let me know so we can draft a personalized prep plan!*`;
};

/**
 * Generate a dynamic action plan for NIP Converter
 */
const generateMockNipPlan = (message) => {
  // Try to parse details from message
  const companyMatch = message.match(/company requirement:\s*CGPA\s*([\d.]+),\s*Skills:\s*([^,]+),\s*Zero\s*backlogs/i) || [];
  const studentMatch = message.match(/Student profile:\s*CGPA\s*([\d.]+),\s*Skills:\s*([^,]+),\s*Backlogs:\s*(\d+)/i) || [];
  
  let companyCg = 7.5;
  let studentCg = 6.8;
  let studentBacklogs = 1;
  
  if (companyMatch[1]) companyCg = parseFloat(companyMatch[1]);
  if (studentMatch[1]) studentCg = parseFloat(studentMatch[1]);
  if (studentMatch[3]) studentBacklogs = parseInt(studentMatch[3]);

  const cgpaGap = (companyCg - studentCg).toFixed(1);

  return `❌ **You are currently NOT eligible for this recruitment drive.**

### 📊 Gap Summary:
* **CGPA:** Current ${studentCg} (Cutoff: ${companyCg}) — Gap: ${cgpaGap} points.
* **Backlogs:** Current ${studentBacklogs} active (Cutoff: 0 active required).
* **Missing Skills:** Missing critical required stack (e.g., Docker, System Design, AWS).

### 🎯 Step-by-Step Action Plan:

1. **Immediate CGPA Recovery:** 
   Maintain high semester performance. Target at least 8.2 in the upcoming semester. Submit all assignments, clear quizzes, and attend 90%+ classes.
   
2. **Clear the Active Backlog:**
   Contact the academic registrar office immediately. Enroll in the next supplementary exam cycle. Use [GeeksforGeeks CS Course](https://www.geeksforgeeks.org/) to study the backlogged subject.
   
3. **Targeted Tech Upskilling:**
   * **Learn Docker:** Master basic Dockerfiles and docker-compose. Use [W3Schools Docker](https://www.w3schools.com/docker/) & [YouTube Tutorials](https://www.youtube.com/results?search_query=docker+tutorial).
   * **Learn System Design:** Understand microservices and REST API architecture. Use [GeeksforGeeks System Design](https://www.geeksforgeeks.org/system-design-tutorial/).
   
4. **Get Verified on PlacePrep:**
   Complete the **Aptitude practice test** and upload coding certificates. Ask Placement Officer Meera R. to verify your skill badges to boost profile visibility.

**📅 Estimated Timeline to Eligibility:** 2 - 3 Months of focused effort.

*Set your daily study blocks now. A systematic approach will bridge this gap in no time!*`;
};

/**
 * Generate a test evaluation plan
 */
const generateMockTestExplanation = (message) => {
  return `### 📊 Practice Test AI Review & Action Report

Thank you for completing the test. Below is a detailed breakdown of your weak points and explanations for the questions you missed.

#### 1. Quantitative Aptitude (Speed & Distance)
* **Question:** A train travels 360 km in 4 hours. What is its speed?
* **Your Answer:** 72 km/h ❌
* **Correct Answer:** 90 km/h (Option C) ✅
* **AI Explanation:** Speed = Distance / Time. Here, Speed = 360 km / 4 hours = 90 km/h. To calculate quickly in examinations: divide distance by hours.

#### 2. Logical Reasoning (Sequence Progression)
* **Question:** Find the next number in the series: 2, 6, 12, 20, ___
* **Your Answer:** 28 ❌
* **Correct Answer:** 30 (Option B) ✅
* **AI Explanation:** The logic is $n^2 + n$ or adding consecutive even numbers:
  * $1^2 + 1 = 2$
  * $2^2 + 2 = 6$ (diff +4)
  * $3^2 + 3 = 12$ (diff +6)
  * $4^2 + 4 = 20$ (diff +8)
  * The next term is $5^2 + 5 = 30$ (diff +10).

#### 3. Verbal Ability (Synonyms)
* **Question:** Choose the synonym of **ARTICULATE**.
* **Your Answer:** Hesitant ❌
* **Correct Answer:** Fluent/Expressive (Option A) ✅
* **AI Explanation:** "Articulate" means the ability to speak fluently and coherently. "Fluent" matches this meaning perfectly, whereas "Hesitant" is an antonym.

### 📚 Targeted Learning Path:
* Quant Tricks: [GeeksforGeeks Aptitude](https://www.geeksforgeeks.org/aptitude-questions-and-answers/)
* Series Completion: [YouTube Logical Reasoning Prep](https://www.youtube.com/results?search_query=logical+reasoning+series+questions)

*Every error is an opportunity to learn. Focus on these concepts and try the test again!*`;
};
