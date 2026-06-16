import html2canvas from 'html2canvas';

/**
 * Export the main forecast component as an image
 * Captures: Habit name, Timeline, DNA Profile, Future You Summary
 */
export const exportComponentAsImage = async (elementId, filename = 'ripplex-forecast') => {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  try {
    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
      scale: 2, // High resolution export
      logging: false,
      allowTaint: true,
      width: element.scrollWidth,
      height: element.scrollHeight,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight,
    });
    
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `${filename}.png`;
    link.click();
  } catch (error) {
    console.error('Failed to export visualization image:', error);
  }
};

/**
 * Export a specific section by ID
 */
export const exportSectionAsImage = async (elementId, sectionName) => {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  try {
    const canvas = await html2canvas(element, {
      useCORS: true,
      backgroundColor: document.documentElement.classList.contains('dark') ? '#0f172a' : '#ffffff',
      scale: 2,
      logging: false,
    });
    
    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = `ripplex-${sectionName}.png`;
    link.click();
  } catch (error) {
    console.error(`Failed to export ${sectionName}:`, error);
  }
};