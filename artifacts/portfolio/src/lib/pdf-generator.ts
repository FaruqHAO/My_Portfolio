import { jsPDF } from "jspdf";
import { personalInfo, experiences, skills, education, certifications, training } from "./cv-data";

export function generateResumePdf() {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const marginX = 20;
  let cursorY = 20;
  const pageWidth = doc.internal.pageSize.width;
  const contentWidth = pageWidth - marginX * 2;

  const ensureSpace = (height: number) => {
    if (cursorY + height > doc.internal.pageSize.height - 18) {
      doc.addPage();
      cursorY = 20;
    }
  };

  const addTitle = (text: string) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(21);
    doc.setTextColor(20, 38, 61);
    const lines = doc.splitTextToSize(text, contentWidth);
    lines.forEach((line: string) => {
      ensureSpace(9);
      doc.text(line, marginX, cursorY);
      cursorY += 8;
    });
  };

  const addSubtitle = (text: string) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    const lines = doc.splitTextToSize(text, contentWidth);
    lines.forEach((line: string) => {
      ensureSpace(6);
      doc.text(line, marginX, cursorY);
      cursorY += 5;
    });
  };

  const addSectionHeader = (text: string) => {
    ensureSpace(14);
    cursorY += 4;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(31, 56, 84);
    doc.text(text.toUpperCase(), marginX, cursorY);
    cursorY += 2;
    doc.setDrawColor(216, 155, 50);
    doc.setLineWidth(0.5);
    doc.line(marginX, cursorY, pageWidth - marginX, cursorY);
    cursorY += 7;
  };

  const addParagraph = (text: string, fontSize = 9, isBullet = false) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(51, 65, 85);
    const lines = doc.splitTextToSize(text, isBullet ? contentWidth - 8 : contentWidth);
    lines.forEach((line: string, index: number) => {
      ensureSpace(5);
      if (isBullet && index === 0) doc.text("• " + line, marginX + 2, cursorY);
      else doc.text(line, marginX + (isBullet ? 6 : 0), cursorY);
      cursorY += 4.5;
    });
    cursorY += 1.5;
  };

  addTitle(personalInfo.name);
  addSubtitle(personalInfo.title);
  addSubtitle(`${personalInfo.location} | ${personalInfo.phone} | ${personalInfo.email}`);
  addSubtitle(`${personalInfo.linkedin} | ${personalInfo.github}`);

  addSectionHeader("Professional Summary");
  addParagraph(personalInfo.summary);

  addSectionHeader("Work Experience");
  experiences.forEach((exp) => {
    ensureSpace(18);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(20, 38, 61);
    doc.text(exp.title, marginX, cursorY);
    cursorY += 5;
    doc.setFont("helvetica", "italic");
    doc.setTextColor(71, 85, 105);
    doc.text(exp.company, marginX, cursorY);
    cursorY += 5;
    addSubtitle(`${exp.period} | ${exp.location}`);
    exp.bullets.forEach((bullet) => addParagraph(bullet, 9, true));
    cursorY += 2;
  });

  addSectionHeader("Technical Skills");
  skills.forEach((group) => {
    addParagraph(`${group.category}: ${group.items.join(", ")}`, 9);
  });

  addSectionHeader("Education");
  education.forEach((item) => {
    ensureSpace(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(20, 38, 61);
    doc.text(item.degree, marginX, cursorY);
    cursorY += 5;
    addParagraph(`${item.institution} | ${item.period}`, 9);
  });

  addSectionHeader("Certifications & Training");
  certifications.forEach((item) => addParagraph(item, 9, true));
  training.forEach((item) => addParagraph(item, 9, true));

  doc.save("Faruq_Akintunde_Odetola_Resume.pdf");
}
