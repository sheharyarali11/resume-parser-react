const extract = require('pdf-extraction');


// Hardcoded list of skills for extraction
const hardcodedSkills = [
  'javascript', 'typescript', 'react', 'angular', 'vue', 'node.js',
  'express', 'python', 'django', 'fastapi', 'sql', 'postgresql',
  'mongodb', 'aws', 'docker', 'kubernetes', 'java', 'spring',
  'c++', 'c#', '.net', 'php', 'laravel', 'ruby', 'rails', 'go',
  'kotlin', 'swift', 'android', 'ios', 'html', 'css', 'sass',
  'less', 'webpack', 'babel', 'git', 'jira', 'agile', 'scrum',
  'rest api', 'graphql', 'azure', 'gcp', 'terraform', 'ansible',
  'jenkins', 'ci/cd', 'unit testing', 'jest', 'mocha', 'cypress',
  'selenium', 'data science', 'machine learning', 'pytorch',
  'tensorflow', 'pandas', 'numpy', 'scikit-learn', 'r', 'tableau',
  'power bi', 'excel', 'gimp', 'photoshop', 'illustrator',
  'figma', 'ux/ui', 'frontend', 'backend', 'fullstack', 'devops'
];

function extractSkills(text) {
  const lowerCaseText = text.toLowerCase();
  const foundSkills = new Set();

  hardcodedSkills.forEach(skill => {
    // Simple check for now, can be improved with regex for variants if needed
    if (lowerCaseText.includes(skill)) {
      foundSkills.add(skill);
    }
  });

  return Array.from(foundSkills);
}

function estimateExperience(text) {
  let years = 'Not detected';
  const lowerCaseText = text.toLowerCase();

  // Step 1: Explicit Years
  // Regex to find "X years of experience" or "over X years"
  const explicitYearsRegex = /(\d+)\s*(?:years?|yrs?)\s*(?:of experience|exp)?|over\s*(\d+)\s*years?/gi;
  let match;
  let highestExplicitYear = 0;

  while ((match = explicitYearsRegex.exec(lowerCaseText)) !== null) {
    const yearNum = parseInt(match[1] || match[2], 10);
    if (!isNaN(yearNum) && yearNum > highestExplicitYear) {
      highestExplicitYear = yearNum;
    }
  }

  if (highestExplicitYear > 0) {
    years = `${highestExplicitYear} years (explicit)`;
    return years;
  }

  // Step 2: Date Ranges (Fallback)
  // Regex to find year ranges like "YYYY - YYYY" or "YYYY - Present"
  const dateRangeRegex = /(\d{4})\s*-\s*(\d{4}|present|current)/gi;
  let totalExperienceFromRanges = 0;
  const currentYear = new Date().getFullYear();

  while ((match = dateRangeRegex.exec(lowerCaseText)) !== null) {
    const startYear = parseInt(match[1], 10);
    let endYear;
    if (match[2].toLowerCase() === 'present' || match[2].toLowerCase() === 'current') {
      endYear = currentYear;
    } else {
      endYear = parseInt(match[2], 10);
    }

    if (!isNaN(startYear) && !isNaN(endYear) && endYear >= startYear) {
      totalExperienceFromRanges += (endYear - startYear);
    }
  }

  if (totalExperienceFromRanges > 0) {
    years = `${totalExperienceFromRanges} years (from date ranges)`;
    return years;
  }

  return years;
}


async function processResume(pdfBuffer) {
  try {
    const data = await extract(pdfBuffer);
    const extractedText = data.text;

    const skills = extractSkills(extractedText);
    const experience = estimateExperience(extractedText); // Estimate experience

    return { extractedText, skills, experience };
  } catch (error) {
    console.error('Error parsing PDF with pdf-extraction:', error);
    throw new Error('Error processing PDF file with pdf-extraction.');
  }
}

module.exports = {
  processResume
};
