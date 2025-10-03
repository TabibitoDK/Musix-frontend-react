from playwright.sync_api import Page, expect

def test_guitar_effector_ui(page: Page):
    """
    This test verifies that the main UI components of the guitar effector app are rendered correctly.
    """
    # 1. Arrange: Go to the application's URL.
    page.goto("http://localhost:5173/")

    # 2. Assert: Check for the presence of the main components.
    # Check if the "Connect" button is visible.
    connect_button = page.get_by_role("button", name="Connect")
    expect(connect_button).to_be_visible()

    # Check if the "Input" node is visible.
    input_node = page.get_by_text("Input")
    expect(input_node).to_be_visible()

    # Check if the "Amplifier" node is visible.
    amplifier_node = page.get_by_text("Amplifier")
    expect(amplifier_node).to_be_visible()

    # Check if the "Output" node is visible.
    output_node = page.get_by_text("Output")
    expect(output_node).to_be_visible()

    # 3. Screenshot: Capture the final result for visual verification.
    page.screenshot(path="jules-scratch/verification/verification.png")