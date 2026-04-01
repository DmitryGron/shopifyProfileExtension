# Customer Account Profile Extension

A Shopify app that adds a customizable section to the Customer Account Profile page. Fully customizable through the Shopify theme editor - no code changes needed!

## Features

✅ **Theme Editor Customization** - Edit all content directly in Shopify theme customizer  
✅ **No Code Required** - Merchants can customize without touching any code  
✅ **Multiple Content Types** - Headings, text, images, buttons, links, badges  
✅ **Toggle Sections** - Show/hide sections with simple checkboxes  
✅ **Live Preview** - See changes in real-time while customizing

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Connect to your Shopify store:

   ```bash
   npm run dev
   ```

3. Follow the prompts to:
   - Log in to your Shopify Partner account
   - Select or create an app
   - Select your development store

4. Deploy the extension:
   ```bash
   npm run deploy
   ```

## Extension Details

- **Type**: Customer Account UI Extension
- **Target**: `customer-account.profile.block.render`
- **Location**: Customer Account Profile page

## How to Customize

### Using the Theme Editor (Recommended)

1. After deploying, go to **Shopify Admin** → **Settings** → **Customer accounts**
2. Make sure you're using the **new customer account experience**
3. Click **Customize** to open the theme editor
4. Navigate to the **Profile** page
5. Add the **"customer-profile-block"** extension
6. Customize all settings in the sidebar:
   - **Section Title** - Change the heading
   - **Show Banner Image** - Toggle banner on/off
   - **Banner Image URL** - Upload or paste image URL
   - **Welcome Message** - Edit welcome text
   - **Show Primary Button** - Toggle button visibility
   - **Primary Button Text & URL** - Customize the call-to-action
   - **Show Status Badges** - Toggle badges on/off
   - **Badge Text** - Customize badge labels
   - **Show Quick Links** - Toggle links section
   - **Link Text & URLs** - Add up to 3 custom links

All changes are saved automatically and appear live on your customer account pages!

### Customizable Elements

- ✏️ **Section title and welcome message**
- 🖼️ **Banner image** (with URL)
- 🔘 **Primary call-to-action button**
- 🏷️ **Status badges** (2 customizable)
- 🔗 **Quick links** (up to 3)
- 👁️ **Visibility toggles** for each section

### Advanced Customization

To add more fields or change the layout, edit:

- `extensions/customer-profile-block/shopify.extension.toml` - Add settings
- `extensions/customer-profile-block/src/BlockExtension.jsx` - Update component

### Examples

See `extensions/customer-profile-block/CONFIG_EXAMPLES.md` for complete examples including:

- Loyalty/Rewards programs
- Membership/Subscription info
- Content hubs with videos
- API-integrated dashboards
