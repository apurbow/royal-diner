(() => {
    "use strict";

    /*
     * ROYAL DINER chatbot knowledge.
     * MENU_ITEMS and the existing i18n helpers remain the source of truth for dishes.
     * Keep these website facts aligned with the visible pages and their form scripts.
     */
    const restaurant = Object.freeze({
        identity: Object.freeze({
            name: "ROYAL DINER",
            fictional: true,
            concept: "Japanese Western-style comfort food (yoshoku)",
            description: "A relaxed diner concept built around familiar Japanese yoshoku dishes and everyday comfort food.",
            story: "The site presents ROYAL DINER as a familiar, welcoming table for everyday meals, from lunch to dinner.",
            foodPhilosophy: "The About page emphasizes balanced seasoning, satisfying textures and familiar dishes served in a welcoming way.",
            atmosphere: "The About page describes warm colours, comfortable seats and an unhurried, welcoming atmosphere.",
            occasions: Object.freeze(["solo meals", "meals with friends", "family gatherings"]),
            examples: Object.freeze(["omurice", "hamburg steak", "gratin", "curry", "pasta", "stew"])
        }),
        location: Object.freeze({
            city: "Tokyo",
            country: "Japan",
            display: "Tokyo, Japan",
            streetAddress: null,
            mapUrl: null
        }),
        contact: Object.freeze({
            phone: "03-0000-0000",
            email: "info@royal-diner.com",
            isReal: false
        }),
        hours: Object.freeze({
            periods: Object.freeze([
                Object.freeze({ name: "Lunch", start: "11:00", end: "15:00" }),
                Object.freeze({ name: "Dinner", start: "17:00", end: "21:00" })
            ]),
            lastOrderMinutesBeforeClosing: 30,
            holidayChangesPossible: true,
            weeklySchedulePublished: false,
            liveStatusAvailable: false,
            separateOnlineOrderHoursPublished: false
        }),
        order: Object.freeze({
            types: Object.freeze([
                Object.freeze({ id: "delivery", name: "Delivery", description: "The demo form asks for a delivery address." }),
                Object.freeze({ id: "pickup", name: "Pickup", description: "Place a demo order and collect it from the restaurant." }),
                Object.freeze({ id: "eat-in", name: "Eat-in", description: "Place a demo order for dining in; a table number is optional." })
            ]),
            deliveryFee: 300,
            paymentCollected: false,
            timeModes: Object.freeze(["As soon as possible", "Schedule"]),
            scheduledMinimumLeadMinutes: 15,
            requiredFields: Object.freeze(["Full name", "Telephone number"]),
            optionalFields: Object.freeze(["Email address"]),
            deliveryAddressRequiredForDelivery: true,
            postalCodeOptionalForDelivery: true,
            tableNumberOptionalForEatIn: true,
            actualFulfilment: false,
            separateMobileAppDescribed: false,
            orderNotesOptional: true,
            orderCanBeCancelledWhenStatusReceived: true,
            liveTrackingAvailable: false
        }),
        reservation: Object.freeze({
            minimumGuests: 1,
            maximumGuests: 12,
            largePartyMinimum: 7,
            largePartyNoticeHours: 48,
            timeSlots: Object.freeze(["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00"]),
            simulatedSeatsPerTimeSlot: 24,
            seatingPreferences: Object.freeze(["No preference", "Window seat", "Quiet area", "Booth seating"]),
            occasions: Object.freeze(["Birthday", "Anniversary", "Family gathering", "Business meal", "Other celebration"]),
            nameRequired: true,
            phoneRequired: true,
            emailOptional: true,
            notesOptional: true,
            preferencesGuaranteed: false,
            editAndCancelAvailable: true,
            liveAvailabilityAvailable: false,
            dateMustBeTodayOrFuture: true,
            availabilityUsesBrowserSavedReservations: true,
            seatsPerTimeSlotInDemo: 24
        }),
        website: Object.freeze({
            pages: Object.freeze([
                Object.freeze({ name: "Home", href: "index.html", purpose: "Featured dishes, ordering choices, FAQs and quick restaurant information." }),
                Object.freeze({ name: "Menu", href: "menu.html", purpose: "Browse menu categories, item descriptions, prices and add dishes to the cart." }),
                Object.freeze({ name: "Order", href: "order.html", purpose: "Choose delivery, pickup or eat-in, enter details, review a demo order and view My Orders." }),
                Object.freeze({ name: "Reservation", href: "reservation.html", purpose: "Choose a date, time and party size, enter visit details, review and manage demo reservations." }),
                Object.freeze({ name: "About", href: "about.html", purpose: "Read about the yoshoku concept, atmosphere, location, hours and contact details." })
            ]),
            homeFeaturedDishesCanBeAddedToCart: true,
            cartCanEditQuantities: true,
            orderHistoryAvailable: true,
            reservationHistoryAvailable: true,
            loginOrAccountRequired: false,
            dedicatedMobileAppDescribed: false,
            mobileBrowserUse: true,
            homeFaqTopics: Object.freeze(["yoshoku", "adding dishes from Home to cart", "placing an order", "advance reservations", "finding saved order and reservation details", "opening hours"])
        }),
        demo: Object.freeze({
            isFictional: true,
            ordersAreSimulated: true,
            reservationsAreSimulated: true,
            deliveryAndPickupAreSimulated: true,
            formAndOrderDataStayInBrowser: true,
            noServerSubmission: true,
            noPayment: true,
            orderQrContainsOnlyReference: true,
            reservationQrContainsOnlyReference: true,
            chatHistoryStorage: "sessionStorage",
            chatHistoryLimit: 30
        })
    });

    const categoryAliases = Object.freeze([
        Object.freeze({ category: "Rice & Omurice", terms: ["rice", "rice dishes", "omurice", "omuraisu", "omelette rice", "omelet rice", "hayashi rice", "ご飯もの", "オムライス", "ライス", "ハヤシライス"] }),
        Object.freeze({ category: "Steak & Hamburg", terms: ["steak", "beef steak", "hamburg", "hamburg steak", "hamburger steak", "hambagu", "ハンバーグ", "ステーキ"] }),
        Object.freeze({ category: "Pasta & Oven-Baked", terms: ["pasta", "spaghetti", "carbonara", "napolitan", "gratin", "doria", "lasagna", "oven baked", "baked dishes", "パスタ", "スパゲッティ", "ドリア", "グラタン", "ラザニア"] }),
        Object.freeze({ category: "Curry & Stews", terms: ["curry", "curries", "stew", "stews", "hayashi", "カレー", "シチュー", "ハヤシ"] }),
        Object.freeze({ category: "Chicken & Seafood", terms: ["chicken dishes", "seafood dishes", "fish dishes", "shrimp dishes", "fried chicken", "チキン料理", "シーフード料理", "魚料理", "エビ料理"] }),
        Object.freeze({ category: "Sides & Salads", terms: ["side", "sides", "salad", "salads", "fries", "potato", "soup", "サラダ", "サイド", "ポテト", "スープ"] }),
        Object.freeze({ category: "Bread & Bakery", terms: ["bread", "bakery", "toast", "roll", "garlic bread", "パン", "トースト"] }),
        Object.freeze({ category: "Desserts", terms: ["dessert", "desserts", "sweet", "sweets", "cake", "pudding", "parfait", "ice cream", "tiramisu", "apple pie", "デザート", "ケーキ", "プリン", "パフェ", "甘いもの"] }),
        Object.freeze({ category: "Drinks", terms: ["drink", "drinks", "beverage", "beverages", "coffee", "tea", "juice", "soda", "ドリンク", "飲み物", "コーヒー", "紅茶", "ジュース"] })
    ]);

    const ingredientAliases = Object.freeze([
        Object.freeze({ terms: ["chicken", "chicken meat", "鶏肉", "チキン", "鶏"], search: ["chicken", "鶏"] }),
        Object.freeze({ terms: ["beef", "牛肉", "ビーフ"], search: ["beef", "牛肉"] }),
        Object.freeze({ terms: ["shrimp", "prawn", "えび", "エビ"], search: ["shrimp", "えび", "エビ"] }),
        Object.freeze({ terms: ["fish", "salmon", "white fish", "seafood", "魚", "魚介", "サーモン"], search: ["fish", "salmon", "seafood", "魚", "サーモン"] }),
        Object.freeze({ terms: ["tomato", "トマト"], search: ["tomato", "トマト"] }),
        Object.freeze({ terms: ["egg", "eggs", "卵", "たまご"], search: ["egg", "卵", "たまご"] }),
        Object.freeze({ terms: ["cheese", "チーズ"], search: ["cheese", "チーズ"] }),
        Object.freeze({ terms: ["mushroom", "mushrooms", "きのこ", "マッシュルーム"], search: ["mushroom", "きのこ"] }),
        Object.freeze({ terms: ["potato", "potatoes", "じゃがいも", "ポテト"], search: ["potato", "じゃがいも", "ポテト"] }),
        Object.freeze({ terms: ["onion", "onions", "玉ねぎ", "たまねぎ"], search: ["onion", "玉ねぎ"] }),
        Object.freeze({ terms: ["bacon", "ベーコン"], search: ["bacon", "ベーコン"] }),
        Object.freeze({ terms: ["sausage", "ソーセージ"], search: ["sausage", "ソーセージ"] }),
        Object.freeze({ terms: ["garlic", "にんにく", "ニンニク"], search: ["garlic", "にんにく", "ニンニク"] }),
        Object.freeze({ terms: ["apple", "りんご", "リンゴ"], search: ["apple", "りんご", "リンゴ"] }),
        Object.freeze({ terms: ["matcha", "green tea", "抹茶"], search: ["matcha", "抹茶"] }),
        Object.freeze({ terms: ["rice", "white rice", "chicken rice", "ご飯", "ライス"], search: ["rice", "ご飯", "ライス"] }),
        Object.freeze({ terms: ["cabbage", "キャベツ"], search: ["cabbage", "キャベツ"] }),
        Object.freeze({ terms: ["cucumber", "きゅうり", "キュウリ"], search: ["cucumber", "きゅうり", "キュウリ"] }),
        Object.freeze({ terms: ["carrot", "carrots", "にんじん", "人参"], search: ["carrot", "にんじん", "人参"] }),
        Object.freeze({ terms: ["lemon", "レモン"], search: ["lemon", "レモン"] }),
        Object.freeze({ terms: ["cream", "cream sauce", "クリーム"], search: ["cream", "クリーム"] }),
        Object.freeze({ terms: ["milk", "ミルク", "牛乳"], search: ["milk", "ミルク", "牛乳"] }),
        Object.freeze({ terms: ["chocolate", "チョコレート"], search: ["chocolate", "チョコレート"] }),
        Object.freeze({ terms: ["cinnamon", "シナモン"], search: ["cinnamon", "シナモン"] }),
        Object.freeze({ terms: ["vanilla", "バニラ"], search: ["vanilla", "バニラ"] })
    ]);

    function readArrayFromStorage(key) {
        try {
            const value = JSON.parse(window.localStorage?.getItem(key) || "[]");
            return Array.isArray(value) ? value : [];
        } catch (error) {
            return [];
        }
    }

    window.ROYAL_DINER_CHATBOT_KNOWLEDGE = Object.freeze({
        restaurant,
        categoryAliases,
        ingredientAliases,
        getMenuItems() {
            const source = typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS) ? MENU_ITEMS : [];
            return source.map(item => ({
                ...item,
                localizedName: window.getLocalizedMenuField?.(item.id, "name", item.name) || item.name,
                localizedDescription: window.getLocalizedMenuField?.(item.id, "description", item.description) || item.description,
                localizedDetails: window.getLocalizedMenuField?.(item.id, "details", item.details) || item.details,
                localizedCategory: window.getLocalizedMenuCategory?.(item.category) || item.category
            }));
        },
        getCartSummary() {
            const source = readArrayFromStorage("cart");
            const menu = typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS) ? MENU_ITEMS : [];
            const items = source.filter(item => item && typeof item.id === "string")
                .map(item => {
                    const menuItem = menu.find(entry => entry.id === item.id);
                    const quantity = Math.max(1, Math.min(99, Math.floor(Number(item.quantity) || 1)));
                    const price = Math.max(0, Number(menuItem?.price ?? item.price) || 0);
                    return {
                        id: item.id,
                        name: menuItem?.name || String(item.name || "Menu item"),
                        localizedName: window.getLocalizedMenuField?.(item.id, "name", menuItem?.name || item.name) || menuItem?.name || item.name,
                        price,
                        quantity,
                        lineTotal: price * quantity
                    };
                });
            return {
                items,
                itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
                subtotal: items.reduce((sum, item) => sum + item.lineTotal, 0)
            };
        },
        getLocalRecordCounts() {
            return {
                orders: readArrayFromStorage("orders").length,
                reservations: readArrayFromStorage("reservations").length
            };
        }
    });
})();
