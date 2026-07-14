# React Shopping Cart QA Plan - Negative Scenarios

## Application Overview

Extended negative testing plan for the React shopping cart app covering filter misuse, cart edge cases, malformed state handling, and resilience behaviors.

## Test Scenarios

### 1. Negative Testing

**Seed:** `Playwright/tests/shopping-cart.spec.ts`

#### 1.1. Apply multiple size filters without breaking the product list

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Open the app and click multiple size filters in sequence
    - expect: The UI remains responsive and the product list updates consistently without duplicate or missing products

#### 1.2. Add the same product repeatedly and verify cart quantity handling

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Add the same product several times in succession
    - expect: The quantity increments correctly and the cart subtotal updates without double counting or inconsistent totals

#### 1.3. Open the cart with no items and validate empty-state behavior

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Attempt to open the cart before adding any products
    - expect: The cart stays stable and shows a clear empty or zero-state without errors

#### 1.4. Rapidly toggle filters while products are being added

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Quickly switch size filters while adding products to the cart
    - expect: The app does not crash, lose cart state, or show mismatched product details

#### 1.5. Verify subtotal remains correct after repeated quantity changes

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Increase and decrease the same item quantity multiple times
    - expect: The displayed subtotal remains mathematically correct and reflects the current quantity accurately

#### 1.6. Validate resilience when the cart is emptied and reopened

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Remove the only item from the cart and reopen it
    - expect: The cart gracefully returns to an empty state and the UI remains functional

#### 1.7. Check for UI stability when selecting unsupported or repeated size combinations

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Click the same size filter multiple times and then select another filter
    - expect: The list remains consistent and no broken or duplicated product states appear

#### 1.8. Assess behavior under slow network or delayed rendering

**File:** `Playwright/tests/shopping-cart.spec.ts`

**Steps:**
  1. Simulate delayed page rendering or slow navigation
    - expect: The app shows loading states or remains usable without blank content or frozen controls
