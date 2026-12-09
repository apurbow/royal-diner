# ROYAL DINER — Chatbot Knowledge and Maintenance Guide

This guide describes the information and behaviour available to the local JavaScript chatbot. ROYAL DINER is a fictional graduation-project restaurant. All restaurant details, menu items, descriptions, photos and prices are demonstration content.

## 1. How the chatbot is built

| File | Responsibility |
|---|---|
| `js/chatbot.js` | Chat UI behaviour, intent recognition, pattern matching, follow-up context, responses and suggested questions. |
| `js/chatbot-knowledge.js` | Restaurant facts, order and reservation rules, aliases for categories and ingredients, and access to menu/cart/browser records. |
| `js/menu-data.js` | Source of truth for the 61 menu records, including names, categories, prices, descriptions and details. |
| `js/i18n.js` | Japanese menu names, descriptions, details and category labels. |
| `css/chatbot.css` | Floating launcher, chat panel, messages, suggestions and responsive layout. |

The launcher and chat-panel markup are embedded directly in each of the five website pages: `index.html`, `menu.html`, `order.html`, `reservation.html` and `about.html`. The same markup and dependencies are also included in `base.html` so the starter template keeps the component. The chatbot follows the same page structure as the cart: markup is present in the page, while CSS and JavaScript are loaded separately. It does not fetch an HTML snippet at runtime. `snippets/chatbot.html` is kept as a reference copy, not as a runtime dependency.

The chatbot scripts are loaded after the menu data and language scripts. Do not duplicate menu records inside the chatbot. When a dish changes, update `js/menu-data.js` and its translations in `js/i18n.js`; the chatbot reads the current data.

## 2. Language and conversation context

- The assistant follows the site's current language: English or Japanese.
- Messages are normalized before matching, including case and full-width/half-width characters.
- The assistant normalizes case and full-width/half-width characters, checks synonyms and multi-word patterns, and tolerates a limited number of spelling mistakes in longer English terms. It is not a general natural-language model.
- Recent topic context is stored separately from the visible transcript. It supports follow-ups such as “Does that include mobile ordering?”, “Can I schedule that?”, “Can I cancel it?”, “What about 8 people?”, “Show me more”, “What is in the first one?” and “Which option is cheapest?”.
- Menu context stores matching dish IDs, the visible result batch and the paging position, not copied dish records. Dish details and prices are looked up again from `MENU_ITEMS`.
- Conversation rules can interpret party size, price limits, ingredient inclusions/exclusions and category combinations. Small-talk responses and contextual fallback prompts are also included.
- Up to 30 visible chat messages are kept in `sessionStorage` for the current tab. Follow-up context is stored in the same tab session. The Clear conversation control clears both the transcript and follow-up context.

## 3. Restaurant information

| Item | Current website information | Source |
|---|---|---|
| Name | ROYAL DINER | All pages |
| Status | Fictional graduation-project restaurant | Demo notice on all pages |
| Concept | Japanese Western-style comfort food (yoshoku) | `index.html`, `about.html` |
| Food examples | Omurice, hamburg steak, gratin, curry, pasta and stew | `index.html`, `about.html`, menu data |
| Atmosphere | Warm colours, comfortable seating and an unhurried diner concept | `about.html` |
| Intended occasions | Solo meals, meals with friends and family gatherings | `about.html` |
| Location | Tokyo, Japan | `index.html`, `about.html` |
| Street address / map | Not provided | `index.html`, `about.html` |
| Phone | 03-0000-0000 (fictional) | `index.html`, `about.html` |
| Email | info@royal-diner.com (fictional) | `index.html`, `about.html` |
| Lunch | 11:00–15:00 | `index.html`, `about.html` |
| Dinner | 17:00–21:00 | `index.html`, `about.html` |
| Last order | 30 minutes before each service period ends: 14:30 and 20:30 | `about.html` |

The website says hours may change on holidays or special occasions. It does not publish different weekday/weekend hours or a live status feed. The location is only specified as Tokyo, Japan; do not invent a street address, delivery area, parking details or map pin. Contact information is fictional and is not a working contact channel.

## 4. Menu and search

- The current `MENU_ITEMS` array contains 61 records across 9 regular categories: Rice & Omurice; Steak & Hamburg; Pasta & Oven-Baked; Curry & Stews; Chicken & Seafood; Sides & Salads; Bread & Bakery; Desserts; Drinks.
- Royal Selection is a separate featured filter containing 5 dishes; it is not a sales ranking or verified popularity list.
- Menu names, category, price, description and details are taken from `js/menu-data.js`.
- Japanese versions come from the existing i18n helpers.
- The chatbot can search by item name, category and selected ingredients; combine category/ingredient/price filters; apply upper/lower price limits and ranges; sort cheaper/more expensive results; exclude listed ingredients; page through results; and show details about a selected dish.
- Follow-ups can compare items from the previous result set, find cheaper alternatives in the same category, return the next batch, and answer questions about listed ingredients, spice notes, price, stock status and nutrition data.
- Ingredient filtering searches the menu's displayed name, description and details. An ingredient exclusion only removes menu entries whose listed text mentions that ingredient. It is not an allergen declaration or a guarantee of suitability.
- The menu has three listed alcoholic drink entries: Draft Beer, House Wine and Whisky Highball. They are still demonstration menu data.
- Calories and nutrition facts, live stock status and real-world popularity/sales rankings are not provided. Royal Selection is a featured section, not a popularity ranking.

## 5. Ordering information

| Rule | Current implementation |
|---|---|
| Order types | Delivery, Pickup and Eat-in |
| Delivery fee | ¥300 when Delivery is selected and the cart contains items |
| Required customer details | Full name and telephone number |
| Optional details | Email, postal code (for Delivery), table number (for Eat-in), and order notes |
| Delivery address | Required for Delivery |
| Timing | As soon as possible or Schedule for later |
| Scheduled time validation | At least 15 minutes in the future |
| Cancellation | An order can be cancelled from My Orders while its status is still Order placed (`received`) |
| Tracking | No live delivery tracking or restaurant-side status updates |

The site has an Order page, not a separate mobile app. Visitors can open the website in a phone browser. The site does not publish separate online/mobile ordering hours, a delivery area, minimum order amount or actual delivery times. Users can choose delivery, pickup or eat-in in the form, but the flow is a simulation: no order is sent, no delivery or pickup is fulfilled, and no payment is collected. The chatbot can explain required/optional fields, scheduling, order history, QR references, cancellation while status is still Order placed, and the absence of live tracking.

## 6. Reservation information

| Rule | Current implementation |
|---|---|
| Party size | 1–12 guests |
| Large parties | Groups of 7 or more require at least 48 hours' notice |
| Time choices | Hourly demo slots from 10:00 through 21:00 |
| Date | Today or a future date; past times are disabled |
| Availability | Calculated from demo capacity and non-cancelled reservations saved in this browser |
| Contact fields | Name and telephone number required; email optional |
| Preferences | Occasion, seating preference and special requests are optional |
| Manage bookings | Upcoming reservations can be viewed, edited and cancelled; past reservations can be reviewed |

The reservation script uses a demo capacity of 24 seats per time slot and checks existing non-cancelled records in browser storage. These values only simulate availability; they are not live restaurant capacity or real open tables. The available reservation time choices do not all align with the published business hours. The chatbot reports the configured form slots separately from the stated business hours and must not imply the form checks real availability. It can interpret explicit party-size follow-ups and reports that 1–12 guests are supported, with 48 hours' notice for groups of 7 or more.

## 7. Browser storage and demo limits

- Cart, order and reservation records are stored in the visitor's browser using the site's existing storage utilities.
- Chat transcript and follow-up context use `sessionStorage` for the current tab.
- No form, chat, order or reservation data is sent to a server by this static demo.
- No payment is taken; no real order, delivery, pickup or table reservation is created.
- Order and reservation QR codes contain the corresponding reference number only.
- The site does not provide accounts/login, a mobile app, live restaurant hours, live delivery tracking or live availability.
- The chatbot does not use a generative AI model, API key, backend or external AI service. It interprets programmed patterns and assembles replies from local website data.

## 8. Supported conversational behaviour

The assistant supports greetings and small talk, food-discovery prompts, restaurant identity and yoshoku questions, location/contact/hours, breakfast and weekly-hours limitations, walk-in and same-day reservation questions, menu browsing and combined filters, recommendations, cart summaries, order types/fees/scheduling/payment/demo status, reservation rules/time choices/history, and privacy/demo questions. Follow-up context is used for menu result sets, selected dishes, hours, orders and reservations. It can also answer that nutrition, live stock, exact delivery coverage, actual delivery time, breakfast service, walk-in policy and specific facilities are not documented.

For unsupported details—such as exact street address, parking, Wi-Fi, real allergen declarations, halal status, delivery boundaries or live operational availability—the assistant should say the website does not specify the information instead of making assumptions.

## 9. Maintenance rules

1. **Change a restaurant fact:** update the matching property in `restaurant` in `js/chatbot-knowledge.js`, the corresponding visible page or form script, and this document.
2. **Change a dish:** update `js/menu-data.js` and the corresponding Japanese entry in `js/i18n.js`. Do not create a duplicate catalog in the chatbot.
3. **Add a synonym:** update `categoryAliases` or `ingredientAliases` in `js/chatbot-knowledge.js`.
4. **Add an intent:** add the matching pattern and English/Japanese responses in `getReply()` in `js/chatbot.js`. Place specific intents before broad terms such as `order`, `delivery`, `reservation` or `menu` so they are not swallowed by a generic answer.
5. **Add follow-up behaviour:** return a context object from `response()` and handle that topic near the beginning of `getReply()`. Store stable item IDs rather than copied item data.
6. **Keep answers grounded:** do not claim facts that are not in the pages or the form scripts. Keep demo limitations and allergen caveats visible.
7. **Preserve component structure:** each real page should contain the chatbot markup directly, include `css/chatbot.css`, load `js/chatbot-knowledge.js` after menu/i18n data, then load `js/chatbot.js`. No runtime HTML fetch is required.

The chatbot intentionally remains a local scripted assistant. It can be improved with more aliases, context rules and data-driven responses, but it cannot provide unrestricted AI conversation or learn automatically.
