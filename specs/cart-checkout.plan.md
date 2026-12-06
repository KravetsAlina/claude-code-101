# Saucedemo Cart and Checkout Test Plan

## Application Overview

Covers cart and checkout on https://www.saucedemo.com as standard_user: add to cart, cart verification, checkout information (validation), overview (totals), finish and order-complete. Seed: tests/seed.spec.ts (logs in as standard_user, lands on /inventory.html). Each scenario starts from a fresh browser context with an empty cart. Data goes in test-data/ (not hardcoded in specs). Locators must be semantic (getByRole/getByPlaceholder/getByLabel/getByTestId). Observed: add/remove buttons have accessible name "Add to cart"/"Remove" (several per page, scope by item); cart link is button "Cart, empty" / "Cart, N items" (testid shopping-cart-link, badge testid shopping-cart-badge); checkout inputs have placeholders "First Name", "Last Name", "Zip/Postal Code" (testids firstName, lastName, postalCode); buttons "Checkout", "Continue Shopping", "Continue", "Cancel", "Finish", "Back Home"; error banner testid "error"; overview testids subtotal-label, tax-label, total-label, payment-info-value, shipping-info-value; item name testid inventory-item-name, price inventory-item-price. Tax observed at 8% of item total (29.99 -> 2.40, total 32.39). Note: the checkout-complete page heading is "Thank you for your order!" (role heading level 2); the Playwright MCP exposed some quirks, so confirm exact add-to-cart testids (pattern add-to-cart-sauce-labs-backpack) before use, and per CLAUDE.md mark any unconfirmed testid as // TODO: confirm testid.

## Test Scenarios

### 1. Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add single item and verify cart contents and badge

**File:** `tests/cart/add-item.spec.ts`

**Steps:**
  1. Using seed (logged in as standard_user). Data: credentials, product 'Sauce Labs Backpack', price $29.99. Verify cart button is named 'Cart, empty' and no badge shown.
    - expect: Cart link has no badge
  2. Click 'Add to cart' on Sauce Labs Backpack.
    - expect: Button on that item changes to 'Remove'
    - expect: Cart badge shows 1 and cart button name is 'Cart, 1 items'
  3. Click the cart link.
    - expect: URL is /cart.html
    - expect: Heading 'Your Cart' shown
    - expect: One row: QTY 1, name 'Sauce Labs Backpack', price $29.99, 'Remove' button
    - expect: 'Continue Shopping' and 'Checkout' buttons visible

#### 1.2. Cart badge count updates when adding multiple items

**File:** `tests/cart/badge-count.spec.ts`

**Steps:**
  1. Add Sauce Labs Backpack, Bike Light and Bolt T-Shirt from inventory. Data: three product names.
    - expect: Badge shows 1, then 2, then 3 after each add
  2. Open cart.
    - expect: Exactly 3 rows listed with correct names and prices (29.99, 9.99, 15.99)
    - expect: Badge still 3

#### 1.3. Remove item from inventory page and from cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. Add Backpack and Bike Light. On inventory click 'Remove' for Bike Light.
    - expect: Button reverts to 'Add to cart'
    - expect: Badge shows 1
  2. Open cart and click 'Remove' on Backpack.
    - expect: Cart list has no items
    - expect: Badge disappears and cart button name is 'Cart, empty'

#### 1.4. Cart persists across navigation and Continue Shopping returns to inventory

**File:** `tests/cart/continue-shopping.spec.ts`

**Steps:**
  1. Add Backpack, open cart, click 'Continue Shopping'.
    - expect: URL is /inventory.html
    - expect: Backpack button still 'Remove'
    - expect: Badge shows 1

#### 1.5. Checkout with empty cart (edge case)

**File:** `tests/cart/empty-cart-checkout.spec.ts`

**Steps:**
  1. Open cart with no items and click 'Checkout'.
    - expect: Observe and record actual behaviour: saucedemo is known to allow proceeding to checkout-step-one with an empty cart; assert the observed behaviour and flag as a potential defect in a comment

### 2. Checkout information step

**Seed:** `tests/seed.spec.ts`

#### 2.1. Missing first name shows error

**File:** `tests/checkout/info-missing-first-name.spec.ts`

**Steps:**
  1. Add Backpack, open cart, click 'Checkout'. Fill Last Name and Zip/Postal Code (data: customer lastName, postalCode), leave First Name empty, click 'Continue'.
    - expect: URL stays /checkout-step-one.html
    - expect: Error banner text 'Error: First Name is required'

#### 2.2. Missing last name shows error

**File:** `tests/checkout/info-missing-last-name.spec.ts`

**Steps:**
  1. Reach checkout step one with item in cart. Fill First Name and Postal Code only, click 'Continue'.
    - expect: URL stays on step one
    - expect: Error 'Error: Last Name is required'

#### 2.3. Missing postal code shows error

**File:** `tests/checkout/info-missing-postal-code.spec.ts`

**Steps:**
  1. Reach step one. Fill First Name and Last Name only, click 'Continue'.
    - expect: URL stays on step one
    - expect: Error 'Error: Postal Code is required'

#### 2.4. All fields empty shows first-name error and error can be dismissed

**File:** `tests/checkout/info-all-empty.spec.ts`

**Steps:**
  1. Reach step one, click 'Continue' with all fields blank.
    - expect: Error 'Error: First Name is required' (first failing field wins)
  2. Click the error close (X) button in the banner (button name to be confirmed, TODO: confirm testid).
    - expect: Banner disappears

#### 2.5. Cancel from information step returns to cart

**File:** `tests/checkout/cancel-step-one.spec.ts`

**Steps:**
  1. Add Backpack, go to checkout step one, fill some fields, click 'Cancel'.
    - expect: URL is /cart.html
    - expect: Backpack still listed, badge 1

### 3. Checkout overview and completion

**Seed:** `tests/seed.spec.ts`

#### 3.1. Happy path: single item checkout end to end

**File:** `tests/checkout/happy-path.spec.ts`

**Steps:**
  1. Add Backpack, open cart, click 'Checkout', fill First Name, Last Name, Zip/Postal Code (data: customer info), click 'Continue'.
    - expect: URL is /checkout-step-two.html
    - expect: Heading 'Checkout: Overview'
    - expect: Item Backpack qty 1 price $29.99
    - expect: Payment 'SauceCard #31337', Shipping 'Free Pony Express Delivery!'
    - expect: Item total: $29.99, Tax: $2.40, Total: $32.39
  2. Click 'Finish'.
    - expect: URL is /checkout-complete.html
    - expect: 'Checkout: Complete!' title
    - expect: Heading 'Thank you for your order!' and dispatch message visible
    - expect: 'Pony Express' image visible
    - expect: Cart badge gone (cart empty)
  3. Click 'Back Home'.
    - expect: URL is /inventory.html
    - expect: Cart empty, all items show 'Add to cart'

#### 3.2. Overview totals equal item total plus tax for multiple items

**File:** `tests/checkout/overview-totals.spec.ts`

**Steps:**
  1. Add Backpack (29.99) and Bolt T-Shirt (15.99), complete step one, reach overview.
    - expect: Both items listed
    - expect: Item total $45.98
    - expect: Tax equals 8% rounded to cents ($3.68)
    - expect: Total equals item total + tax ($49.66); test should parse the numbers and assert the sum, not only literal text

#### 3.3. Cancel from overview returns to inventory and keeps cart

**File:** `tests/checkout/cancel-step-two.spec.ts`

**Steps:**
  1. Reach overview with Backpack, click 'Cancel'.
    - expect: URL is /inventory.html
    - expect: Badge shows 1 and Backpack button reads 'Remove'

#### 3.4. Order complete state clears cart and prevents repeat order

**File:** `tests/checkout/post-order-state.spec.ts`

**Steps:**
  1. Complete full checkout, then navigate to /cart.html.
    - expect: Cart is empty, no badge

#### 3.5. Direct access to checkout pages without login redirects to login

**File:** `tests/checkout/unauthenticated-access.spec.ts`

**Steps:**
  1. In a fresh context (no login, do not use seed) navigate to /checkout-step-one.html.
    - expect: Redirected to login page '/'
    - expect: Error containing "You can only access '/checkout-step-one.html' when you are logged in."
