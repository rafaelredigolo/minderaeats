const { device, expect, element, by, waitFor } = require('detox');

describe('Recipe Finder App', () => {
  beforeAll(async () => {
    await device.launchApp();
  });

  beforeEach(async () => {
    await device.reloadReactNative();
  });

  it('should display home screen with recipes', async () => {
    await waitFor(element(by.id('home-screen')))
      .toBeVisible()
      .withTimeout(10000);

    await expect(element(by.id('search-input'))).toBeVisible();
    await expect(element(by.id('recipes-list'))).toBeVisible();
  });

  it('should allow searching for recipes', async () => {
    await waitFor(element(by.id('search-input')))
      .toBeVisible()
      .withTimeout(10000);

    await element(by.id('search-input')).typeText('chicken');
    await element(by.id('search-input')).tapReturnKey();

    // Wait for search results
    await waitFor(element(by.id('recipes-list')))
      .toBeVisible()
      .withTimeout(5000);
  });

  it('should navigate to recipe detail when recipe is tapped', async () => {
    await waitFor(element(by.id('home-screen')))
      .toBeVisible()
      .withTimeout(10000);

    // Wait for recipes to load and tap the first one
    await waitFor(element(by.id('recipe-card-1')))
      .toBeVisible()
      .withTimeout(10000);

    await element(by.id('recipe-card-1')).tap();

    // Should navigate to recipe detail screen
    await waitFor(element(by.id('recipe-detail-screen')))
      .toBeVisible()
      .withTimeout(5000);

    await expect(element(by.id('favorite-button'))).toBeVisible();
  });

  it('should add recipe to favorites', async () => {
    await waitFor(element(by.id('home-screen')))
      .toBeVisible()
      .withTimeout(10000);

    await waitFor(element(by.id('recipe-card-1')))
      .toBeVisible()
      .withTimeout(10000);

    await element(by.id('recipe-card-1')).tap();

    await waitFor(element(by.id('recipe-detail-screen')))
      .toBeVisible()
      .withTimeout(5000);

    // Add to favorites
    await element(by.id('favorite-button')).tap();

    // Navigate back and check favorites
    await device.pressBack();

    await waitFor(element(by.id('home-screen')))
      .toBeVisible()
      .withTimeout(5000);

    // Navigate to favorites tab
    await element(by.text('Favorites')).tap();

    await waitFor(element(by.id('favorites-screen')))
      .toBeVisible()
      .withTimeout(5000);

    // Should see the favorited recipe
    await expect(element(by.id('favorites-list'))).toBeVisible();
  });

  it('should show empty state when no favorites', async () => {
    // Navigate to favorites tab
    await element(by.text('Favorites')).tap();

    await waitFor(element(by.id('favorites-screen')))
      .toBeVisible()
      .withTimeout(5000);

    // If no favorites, should see empty state
  });
});
