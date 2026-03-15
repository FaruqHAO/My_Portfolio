import { jsPDF } from "jspdf";
import { personalInfo, experiences, skills } from "./cv-data";

export function generateResumePdf() {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const marginX = 20;
  let cursorY = 20;
  const pageWidth = doc.internal.pageSize.width;
  const contentWidth = pageWidth - marginX * 2;

  // Helpers
  const addTitle = (text: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text(text, marginX, cursorY);
    cursorY += 8;
  };

  const addSubtitle = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.setTextColor(71, 85, 105); // slate-600
    doc.text(text, marginX, cursorY);
    cursorY += 10;
  };

  const addSectionHeader = (text: string) => {
    cursorY += 5;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(6, 182, 212); // cyan-500
    doc.text(text.toUpperCase(), marginX, cursorY);
    
    // Underline
    cursorY += 2;
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.setLineWidth(0.5);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 8;
  };

  const addParagraph = (text: string, fontSize = 10, isBullet = false) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(51, 65, 85); // slate-700
    
    const lines = doc.splitTextToSize(text, isBullet ? contentWidth - 10 : contentWidth);
    
    // Check page break
    if (cursorY + (lines.length * 5) > doc.internal.pageSize.height - 20) {
      doc.addPage();
      cursorY = 20;
    }

    lines.forEach((line: string, i: number) => {
      if (isBullet && i === 0) {
        doc.text("• " + line, marginX + 2, cursorY);
      } else if (isBullet) {
        doc.text(line, marginX + 6, cursorY);
      } else {
        doc.text(line, marginX, cursorY);
      }
      cursorY += 5;
    });
    cursorY += 2;
  };

  // Header
  addTitle(personalInfo.name);
  addSubtitle(`${personalInfo.title} | ${personalInfo.location}`);
  addSubtitle(`${personalInfo.email} | ${personalInfo.linkedin} | ${personalInfo.github}`);

  // Summary
  addSectionHeader("Professional Summary");
  addParagraph(personalInfo.summary);

  // Experience
  addSectionHeader("Work Experience");
  experiences.forEach((exp) => {
    // Check page break for experience header
    if (cursorY + 15 > doc.internal.pageSize.height - 20) {
      doc.addPage();
      cursorY = 20;
    }

    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(15, 23, 42);
    doc.text(exp.title, marginX, cursorY);
    
    doc.setFont("helvetica", "normal");
    const rightText = `${exp.period} | ${exp.location}`;
    doc.text(rightText, pageWidth - marginX - doc.getTextWidth(rightText), cursorY);
    cursorY += 6;

    doc.setFont("helvetica", "italic");
    doc.setTextColor(71, 85, 105);
    doc.text(exp.company, marginX, cursorY);
    cursorY += 8;

    exp.bullets.forEach((bullet) => {
      addParagraph(bullet, 10, true);
    });
    cursorY += 4;
  });

  // Skills
  addSectionHeader("Skills & Technologies");
  skills.forEach((skillGroup) => {
    // Check page break
    if (cursorY + 10 > doc.internal.pageSize.height - 20) {
      doc.addPage();
      cursorY = 20;
    }
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${skillGroup.category}:`, marginX, cursorY);
    
    doc.setFont("helvetica", "normal");
    doc.setTextColor(71, 85, 105);
    const skillsText = skillGroup.items.join(", ");
    
    const lines = doc.splitTextToSize(skillsText, contentWidth - doc.getTextWidth(`${skillGroup.category}: `) - 2);
    
    lines.forEach((line: string, i: number) => {
      if (i === 0) {
        doc.text(line, marginX + doc.getTextWidth(`${skillGroup.category}: `) + 2, cursorY);
      } else {
        cursorY += 5;
        doc.text(line, marginX + doc.getTextWidth(`${skillGroup.category}: `) + 2, cursorY);
      }
    });
    cursorY += 8;
  });

  // Save the PDF
  doc.save(`${personalInfo.name.replace(/\s+/g, '_')}_Resume.pdf`);
}
