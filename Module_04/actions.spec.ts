import { test, expect, Page } from '@playwright/test';

// Force tests in this file/block to run sequentially on the same worker
test.describe.configure({ mode: 'serial' });

test.describe('Locators & Actions on a Single URL', () => {
    let page: Page;

    test.beforeAll(async ({ browser }) => {
        page = await browser.newPage();
        await page.goto('file:///C:/Users/admin/Downloads/playwright_actions_gauntlet.html');
    });

    test.afterAll(async () => {

        await page.locator('#reset-gauntlet-btn').click();
    });

    test('TC_001 - Single Click Action', async () => {
        const CK001 = page.locator('#assertion-list li', { hasText: 'Single click() triggered' });
        await expect(CK001).toContainText('TODO');

        const CL01 = page.locator('#topic-matrix').getByRole('button', { name: 'click()', exact: true });
        await expect(CL01).toContainText('click()');

        await page.locator('#btn-single-click').click();
        await expect(page.locator('#status-single')).toHaveText('✓ Clicked');

        const row01 = page.locator('#assertion-list li', { hasText: 'Single click() triggered' });
        await expect(row01).toContainText('PASS');

        const Checklist01 = page.locator('#topic-matrix').getByRole('button', { name: '✓ click()', exact: true });
        await expect(Checklist01).toContainText('✓ click()');

        await expect(page.locator('#event-log-stream')).toContainText('[click()] Single click captured on #btn-single-click');
    });
    test('TC_002 - Double Click Action', async () => {
        const CK002 = page.locator('#assertion-list li', { hasText: 'Double click() triggered' });
        await expect(CK002).toContainText('TODO');

        const CL02 = page.locator('#topic-matrix').getByRole('button', { name: 'dblclick()', exact: true });
        await expect(CL02).toContainText('dblclick()');

        await page.locator('#btn-dbl-click').dblclick();
        await expect(page.locator('#status-dbl')).toHaveText('✓ DblClicked');

        const row02 = page.locator('#assertion-list li', { hasText: 'Double click() triggered' });
        await expect(row02).toContainText('PASS');

        const Checklist02 = page.locator('#topic-matrix').getByRole('button', { name: '✓ dblclick()', exact: true });
        await expect(Checklist02).toContainText('✓ dblclick()');

        await expect(page.locator('#event-log-stream')).toContainText('[dblclick()] Double click captured on #btn-dbl-click');
    });
    test('TC_003 - Right Click Action', async () => {
        const CK003 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(CK003).toContainText('TODO');

        const CL03 = page.locator('#topic-matrix').getByRole('button', { name: "Right click (button: 'right')", exact: true });
        await expect(CL03).toContainText("Right click (button: 'right')");

        await page.locator('#btn-right-click').click({ button: 'right' });
        await expect(page.locator('#status-right')).toHaveText('✓ Right-Clicked');

        const row03 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(row03).toContainText('TODO');

        const Checklist03 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Right click (button: 'right')", exact: true });
        await expect(Checklist03).toContainText("✓ Right click (button: 'right')");

        await expect(page.locator('#event-log-stream')).toContainText("[click({ button: 'right' })] Context menu triggered via right click");
    });
    test('TC_004 - Shift Click', async () => {
        const CK004 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(CK004).toContainText('TODO');

        const CL04 = page.locator('#topic-matrix').getByRole('button', { name: "Modifier clicks (Shift/Ctrl/Alt)", exact: true });
        await expect(CL04).toContainText("Modifier clicks (Shift/Ctrl/Alt)");

        await page.locator('#btn-mod-click').click({ modifiers: ['Shift'] });
        await expect(page.locator('#status-mod')).toHaveText('✓ Shift+Click');

        const row04 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(row04).toContainText('TODO');

        const Checklist04 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Modifier clicks (Shift/Ctrl/Alt)", exact: true });
        await expect(Checklist04).toContainText("✓ Modifier clicks (Shift/Ctrl/Alt)");

        await expect(page.locator('#event-log-stream')).toContainText("[click({ modifiers: ['Shift'] })] Shift-modified click verified");
    });
    test('TC_005 - Coordinate Click', async () => {
        const CK005 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(CK005).toContainText('TODO');

        const CL05 = page.locator('#topic-matrix').getByRole('button', { name: "Coordinate click ({ position })", exact: true });
        await expect(CL05).toContainText("Coordinate click ({ position })");

        await page.locator('#coord-arena').click({ position: { x: 120, y: 54 } });
        await expect(page.locator('#coord-readout')).toHaveText('x: 120, y: 55');

        const row05 = page.locator('#assertion-list li', { hasText: 'Right-click, Shift+click & (120,55) coordinate click' });
        await expect(row05).toContainText('PASS');

        const Checklist05 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Coordinate click ({ position })", exact: true });
        await expect(Checklist05).toContainText("✓ Coordinate click ({ position })");

        await expect(page.locator('#event-log-stream')).toContainText("[click({ position })] Bullseye hit at (120, 55) within tolerance");
    });
    test.skip('TC_006 - Force Click & Moving Trap', async () => {
        const CK006 = page.locator('#assertion-list li', { hasText: 'Force click on shielded button & moving trap hit' });
        await expect(CK006).toContainText('TODO');

        const CL06 = page.locator('#topic-matrix').getByRole('button', { name: "Force click ({ force: true })", exact: true });
        await expect(CL06).toContainText("Force click ({ force: true })");

        await page.getByRole('button', { name: 'Protected Action' }).click({ force: true });
        await page.locator('#moving-trap-btn').click();

        const row06 = page.locator('#assertion-list li', { hasText: 'Force click on shielded button & moving trap hit' });
        await expect(row06).toContainText('TODO');

        const Checklist06 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Force click ({ force: true })", exact: true });
        await expect(Checklist06).toContainText("✓ Force click ({ force: true })");

        await expect(page.locator('#event-log-stream')).toContainText("[click({ position })] Bullseye hit at (120, 55) within tolerance");
    });
    test('TC_007 - Hover Reveal & Scroll Vault', async () => {
        const CK007 = page.locator('#assertion-list li', { hasText: 'Hover submenu & deep scrolled target clicked' });
        await expect(CK007).toContainText('TODO');

        const CL07 = page.locator('#topic-matrix').getByRole('button', { name: "hover()", exact: true });
        await expect(CL07).toContainText("hover()");

        await page.locator('#hover-trigger-btn').hover();
        await page.locator('#hover-secret-action').click();
        await expect(page.locator('#hover-result')).toHaveText('✓ Escalation confirmed via hover menu');
        await page.locator('#scroll-vault').scrollIntoViewIfNeeded();
        await page.locator('#deep-scroll-btn').click();
        await expect(page.locator('#deep-scroll-btn')).toHaveText('✓ Deep Token Claimed');

        const row07 = page.locator('#assertion-list li', { hasText: 'Hover submenu & deep scrolled target clicked' });
        await expect(row07).toContainText('PASS');

        const Checklist07 = page.locator('#topic-matrix').getByRole('button', { name: "✓ hover()", exact: true });
        await expect(Checklist07).toContainText("✓ hover()");
        const Checklist08 = page.locator('#topic-matrix').getByRole('button', { name: "✓ mouse.wheel() / scrollIntoViewIfNeeded()", exact: true });
        await expect(Checklist08).toContainText("✓ mouse.wheel() / scrollIntoViewIfNeeded()");

        await expect(page.locator('#event-log-stream')).toContainText("[hover() + click()] Submenu action confirmed");
        await expect(page.locator('#event-log-stream')).toContainText("[scrollIntoViewIfNeeded()] Clicked scrolled target #deep-scroll-btn");
    });
    test('TC_008 - Fill and keystoke ', async () => {
        const CK008 = page.locator('#assertion-list li', { hasText: "fill('QA_LEAD_2026') & keystroke type('pw-bot')" });
        await expect(CK008).toContainText('TODO');

        const CL08 = page.locator('#topic-matrix').getByRole('button', { name: "fill()", exact: true });
        await expect(CL08).toContainText("fill()");

        await page.locator('#input-fill-alias').fill('QA_LEAD_2026');
        await page.locator('#input-type-throttled').type('pw-bot');
        await expect(page.locator('#input-fill-alias')).toHaveValue('QA_LEAD_2026');
        await expect(page.locator('#input-type-throttled')).toHaveValue('pw-bot');
        await expect(page.locator('#keystroke-count')).toHaveText('Key events: 6');
        await expect(page.locator('#type-check-status')).toHaveText('✓ Typed with real keystrokes');

        const row08 = page.locator('#assertion-list li', { hasText: "fill('QA_LEAD_2026') & keystroke type('pw-bot')" });
        await expect(row08).toContainText('PASS');

        const Checklist08 = page.locator('#topic-matrix').getByRole('button', { name: "✓ fill()", exact: true });
        await expect(Checklist08).toContainText("✓ fill()");
        const Checklist09 = page.locator('#topic-matrix').getByRole('button', { name: "✓ type()", exact: true });
        await expect(Checklist09).toContainText("✓ type()");

        await expect(page.locator('#event-log-stream')).toContainText("[fill()] Exact value 'QA_LEAD_2026' populated");
        await expect(page.locator('#event-log-stream')).toContainText("[type()] Typed 'pw-bot' across 6 key events");
    });
    test("TC_009 - press('Enter') & Shortcut Combo ", async () => {
        const CK009 = page.locator('#assertion-list li', { hasText: "press('Enter') & Ctrl/Meta+K shortcut executed" });
        await expect(CK009).toContainText('TODO');

        const CL09 = page.locator('#topic-matrix').getByRole('button', { name: "press()", exact: true });
        await expect(CL09).toContainText("press()");

        await page.locator('#input-press-cmd').fill('command');

        const text = await page.locator('#input-press-cmd').inputValue();

        await page.locator('#input-press-cmd').press('Control+Enter');
        await page.locator('#input-press-cmd').press('Control+k');

        const row09 = page.locator('#assertion-list li', { hasText: "press('Enter') & Ctrl/Meta+K shortcut executed" });
        await expect(row09).toContainText('PASS');

        const Checklist09 = page.locator('#topic-matrix').getByRole('button', { name: "✓ press()", exact: true });
        await expect(Checklist09).toContainText("✓ press()");
        const Checklist10 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Key combos & down()/up()", exact: true });
        await expect(Checklist10).toContainText("✓ Key combos & down()/up()");

        await expect(page.locator('#event-log-stream')).toContainText('[press(\'Enter\')] Submitted command "command" via Enter key');
        await expect(page.locator('#event-log-stream')).toContainText('[keyboard.press] Shortcut Control+K captured');
    });
    test('TC_010 - Check & Uncheck', async () => {
        const CK010 = page.locator('#assertion-list li', { hasText: 'check() & uncheck() checkboxes toggled' });
        await expect(CK010).toContainText('TODO');
        const CL10 = page.locator('#topic-matrix').getByRole('button', { name: "check()/uncheck()", exact: true });
        await expect(CL10).toContainText("check()/uncheck()");

        await page.locator('#chk-headless').check();
        await expect(page.locator('#chk-headless')).toBeChecked();
        await page.locator('#chk-skip-flaky').uncheck();
        await expect(page.locator('#chk-skip-flaky')).not.toBeChecked();

        const row10 = page.locator('#assertion-list li', { hasText: 'check() & uncheck() checkboxes toggled' });
        await expect(row10).toContainText('PASS');

        const Checklist10 = page.locator('#topic-matrix').getByRole('button', { name: "✓ check()/uncheck()", exact: true });
        await expect(Checklist10).toContainText("✓ check()/uncheck()");

        await expect(page.locator('#event-log-stream')).toContainText('[check()] Trace Viewer checkbox checked');
        await expect(page.locator('#event-log-stream')).toContainText('[uncheck()] Skip Flaky checkbox unchecked');

    });
    test('TC_011 - selectOption() — Pick Chromium & WebKit & Attach files', async () => {
        const CK011 = page.locator('#assertion-list li', { hasText: 'Multi-select (chromium + webkit) & ≥2 files uploaded' });
        await expect(CK011).toContainText('TODO');
        const CL11 = page.locator('#topic-matrix').getByRole('button', { name: "Multi-option selectOption()", exact: true });
        await expect(CL11).toContainText("Multi-option selectOption()");

        await page.locator('#multi-browser-select').selectOption(['chromium', 'webkit']);
        await expect(page.locator('#select-readout')).toContainText('Selected: [chromium, webkit]');
        await page.locator('#file-upload-input').setInputFiles([
            'C:\\Users\\admin\\Pictures\\id.jpg',
            'C:\\Users\\admin\\Pictures\\restaurant.jpg'
        ]);
        await expect(page.locator('#file-readout')).toContainText('Files attached: 2 (id.jpg, restaurant.jpg)');

        const row11 = page.locator('#assertion-list li', { hasText: 'Multi-select (chromium + webkit) & ≥2 files uploaded' });
        await expect(row11).toContainText('PASS');

        const Checklist11 = page.locator('#topic-matrix').getByRole('button', { name: "✓ Multi-option selectOption()", exact: true });
        await expect(Checklist11).toContainText("✓ Multi-option selectOption()");

        await expect(page.locator('#event-log-stream')).toContainText('[selectOption()] Selected [chromium, webkit]');
    });
    test('TC_012 - Drag & Drop', async () => {

        const CK012 = page.locator('#assertion-list li', { hasText: 'dragTo() moved card into Regression Queue' });
        await expect(CK012).toContainText('TODO');

        const CL12 = page.locator('#topic-matrix').getByRole('button', { name: "dragTo()", exact: true });
        await expect(CL12).toContainText("dragTo()");

        await page.locator('#drag-card-source').dragTo(page.locator('#drag-drop-zone'));
        await expect(page.locator('#drag-status')).toContainText('✓ TC-409 moved into Regression Queue');

        const row12 = page.locator('#assertion-list li', { hasText: 'dragTo() moved card into Regression Queue' });
        await expect(row12).toContainText('PASS');

        const Checklist12 = page.locator('#topic-matrix').getByRole('button', { name: "✓ dragTo()", exact: true });
        await expect(Checklist12).toContainText("✓ dragTo()");

        await expect(page.locator('#event-log-stream')).toContainText('[dragTo()] Dragged #drag-card-source into #drag-drop-zone');
    });
    test.skip('TC_013 - mouse.down() → move() → up()', async () => {
        const CK013 = page.locator('#assertion-list li', { hasText: 'mouse.down/move/up drew ≥90px stroke' });
        await expect(CK013).toContainText('TODO');

        const CL13 = page.locator('#topic-matrix').getByRole('button', { name: "mouse.down()/move()/up()", exact: true });
        await expect(CL13).toContainText("mouse.down()/move()/up()");

        


    });
    test('TC_014 - focus() then blur() to Commit Token & Touch / tap() Gesture Pad', async () => {
        const CK014 = page.locator('#assertion-list li', { hasText: 'focus()+blur() lifecycle & Touch/tap() verified' });
        await expect(CK014).toContainText('TODO');

        const CL14 = page.locator('#topic-matrix').getByRole('button', { name: "focus()/blur()", exact: true });
        await expect(CL14).toContainText("focus()/blur()");
        const CL15 = page.locator('#topic-matrix').getByRole('button', { name: "tap() gesture support", exact: true });
        await expect(CL15).toContainText("tap() gesture support");

        await page.locator('#focus-blur-gate').focus();
        await expect(page.locator('#focus-state')).toContainText('focused');
        await page.locator('#focus-blur-gate').blur();
        await expect(page.locator('#blur-state')).toContainText('blurred');

        await page.locator('#touch-gesture-pad').click();
        await expect(page.locator('#touch-pad-status')).toContainText('✓ Gesture verified via tap()/click');

        const row14 = page.locator('#assertion-list li', { hasText: 'focus()+blur() lifecycle & Touch/tap() verified' });
        await expect(row14).toContainText('PASS');

        const Checklist14 = page.locator('#topic-matrix').getByRole('button', { name: "✓ focus()/blur()", exact: true });
        await expect(Checklist14).toContainText("✓ focus()/blur()");
        const Checklist15 = page.locator('#topic-matrix').getByRole('button', { name: "✓ tap() gesture support", exact: true });
        await expect(Checklist15).toContainText("✓ tap() gesture support");

        await expect(page.locator('#event-log-stream')).toContainText('[focus()] Input #focus-blur-gate received focus');
        await expect(page.locator('#event-log-stream')).toContainText('[blur()] Input #focus-blur-gate blurred and committed');
        await expect(page.locator('#event-log-stream')).toContainText('[tap() / touch] Touch/tap interaction registered (tap()/click)');    
});
});