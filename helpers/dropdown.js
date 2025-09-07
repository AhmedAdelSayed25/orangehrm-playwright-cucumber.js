async function selectDropdown(page, labelText, optionText) {
  // دور على الليبل
  const label = await page.waitForSelector(`//label[normalize-space()="${labelText}"]`);

  // من الليبل نجيب عنصر الـ dropdown الأساسي
  const dropdown = await label.evaluateHandle(el =>
    el.closest('.oxd-input-group').querySelector('.oxd-select-text')
  );

  if (!dropdown) throw new Error(`Dropdown for "${labelText}" not found`);

  // اضغط على dropdown عشان يفتح
  await dropdown.asElement().click();

  // استنى القائمة اللي بتظهر بعد الضغط
  await page.waitForSelector('//div[@role="listbox" or contains(@class,"oxd-select-dropdown")]', { timeout: 5000 });

  // دور على الـ option اللي محتاج تختاره
  const option = await page.waitForSelector(
    `//div[@role="option" and normalize-space()="${optionText}"]`,
    { timeout: 5000 }
  );

  // اضغط على الـ option
  await option.click();
}

module.exports = { selectDropdown };

