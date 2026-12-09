(() => {
    "use strict";

    const SESSION_KEY = "royalDinerChatHistory";
    const CONTEXT_KEY = "royalDinerChatContext";
    const MAX_HISTORY = 30;
    const MAX_MESSAGE_LENGTH = 500;
    const ROOT_ID = "royalChatPanel";

    const COPY = {
        en: {
            title: "Royal Assistant",
            launcher: "Open Royal Diner chat",
            launcherTitle: "Chat with Royal Diner",
            status: "Restaurant guide · Local demo",
            intro: "Ask about the menu, ordering, reservations or the restaurant. I can also help you narrow down dishes by ingredient or budget.",
            placeholder: "Type your message...",
            inputLabel: "Type your message",
            send: "Send message",
            close: "Close chat",
            clear: "Clear conversation",
            conversation: "Chat conversation",
            suggestionsLabel: "Suggested questions",
            typing: "Thinking through the details",
            disclaimer: "Local demo assistant · Uses website data and programmed language rules, not a live generative AI service.",
            greeting: "Hello! Welcome to ROYAL DINER. I can help you find something good to eat, explain how ordering and reservations work, or answer questions about the restaurant. What are you curious about?",
            suggestions: [
                ["Recommend something", "What do you recommend?"],
                ["Under ¥1,500", "Show me dishes under ¥1,500."],
                ["Opening hours", "What are your opening hours?"],
                ["Mobile ordering", "Can I order online from my phone?"],
                ["Reservation rules", "How many people can I book for?"],
                ["What is yoshoku?", "What kind of restaurant is this?"]
            ],
            cleared: "Conversation cleared. We're starting fresh. What would you like to know?",
            fallback: "I may not have that detail in the website information. I can help with menu searches, ingredients, prices, restaurant details, opening hours, ordering, reservations and how this demo works. A little more context may help me find the right answer.",
            links: {
                menu: "Explore the menu",
                order: "Open the Order page",
                reservation: "Open the Reservation page",
                about: "About ROYAL DINER",
                orders: "View My Orders",
                reservations: "View My Reservations"
            }
        },
        ja: {
            title: "ロイヤル・アシスタント",
            launcher: "ROYAL DINERのチャットを開く",
            launcherTitle: "ROYAL DINERに質問する",
            status: "レストラン案内 · ローカルデモ",
            intro: "メニュー、ご注文、ご予約、店舗情報について質問できます。食材や予算から料理を探すこともできます。",
            placeholder: "メッセージを入力...",
            inputLabel: "メッセージを入力",
            send: "メッセージを送信",
            close: "チャットを閉じる",
            clear: "会話を消去",
            conversation: "チャットの会話",
            suggestionsLabel: "質問例",
            typing: "回答を整理しています",
            disclaimer: "ローカルデモ用アシスタント · Webサイトの情報とプログラムされたルールを使用します。生成AIサービスではありません。",
            greeting: "ROYAL DINERへようこそ。メニュー選び、ご注文やご予約の方法、店舗情報についてご案内します。何が気になりますか？",
            suggestions: [
                ["おすすめ料理", "おすすめの料理を教えてください。"],
                ["1,500円以下", "1,500円以下の料理を見せてください。"],
                ["営業時間", "営業時間を教えてください。"],
                ["オンライン注文", "スマートフォンから注文できますか？"],
                ["予約人数", "何名まで予約できますか？"],
                ["洋食とは？", "どんなレストランですか？"]
            ],
            cleared: "会話を消去しました。新しく始めましょう。何について知りたいですか？",
            fallback: "Webサイト内の情報から、その内容を確認できませんでした。メニュー、食材、価格、店舗情報、営業時間、ご注文、ご予約、デモの仕組みについてご案内できます。もう少し詳しく質問してみてください。",
            links: {
                menu: "メニューを見る",
                order: "ご注文ページを開く",
                reservation: "ご予約ページを開く",
                about: "ROYAL DINERについて",
                orders: "注文履歴を見る",
                reservations: "予約履歴を見る"
            }
        }
    };

    const CATEGORY_COPY = {
        en: {
            "Rice & Omurice": "Rice & Omurice",
            "Steak & Hamburg": "Steak & Hamburg",
            "Pasta & Oven-Baked": "Pasta & Oven-Baked",
            "Curry & Stews": "Curry & Stews",
            "Chicken & Seafood": "Chicken & Seafood",
            "Sides & Salads": "Sides & Salads",
            "Bread & Bakery": "Bread & Bakery",
            "Desserts": "Desserts",
            "Drinks": "Drinks"
        },
        ja: {
            "Rice & Omurice": "ライス・オムライス",
            "Steak & Hamburg": "ステーキ・ハンバーグ",
            "Pasta & Oven-Baked": "パスタ・オーブン料理",
            "Curry & Stews": "カレー・シチュー",
            "Chicken & Seafood": "チキン・シーフード",
            "Sides & Salads": "サイドメニュー・サラダ",
            "Bread & Bakery": "パン・ベーカリー",
            "Desserts": "デザート",
            "Drinks": "ドリンク"
        }
    };

    const TOPIC_SUGGESTIONS = {
        en: {
            hours: [["Last order?", "What time is last order?"], ["Mobile orders?", "Does that include mobile ordering?"], ["Where are you?", "Where is ROYAL DINER located?"]],
            menu: [["Cheaper options", "Show me cheaper options."], ["More dishes", "Show me more."], ["Recommendations", "What do you recommend?"]],
            order: [["Delivery fee", "How much is delivery?"], ["Scheduled order", "Can I schedule an order?"], ["Payment", "Can I pay online?"]],
            reservation: [["Large groups", "Can I reserve for 8 people?"], ["Seating", "Can I request a window seat?"], ["Cancel", "Can I cancel a reservation?"]],
            restaurant: [["Hours", "What are your opening hours?"], ["Location", "Where are you located?"], ["Contact", "How can I contact the restaurant?"]],
            general: [["Menu ideas", "What do you recommend?"], ["Order help", "How do I place an order?"], ["Reservations", "How do reservations work?"]]
        },
        ja: {
            hours: [["ラストオーダー", "ラストオーダーは何時ですか？"], ["モバイル注文", "モバイル注文も営業時間内ですか？"], ["所在地", "場所を教えてください。"]],
            menu: [["安い料理", "もっと安い料理を見せてください。"], ["ほかの料理", "ほかの料理も見せてください。"], ["おすすめ", "おすすめを教えてください。"]],
            order: [["配送料", "配送料はいくらですか？"], ["時間指定", "注文時間を指定できますか？"], ["支払い", "オンラインで支払えますか？"]],
            reservation: [["大人数", "8名で予約できますか？"], ["座席", "窓側の席を希望できますか？"], ["キャンセル", "予約をキャンセルできますか？"]],
            restaurant: [["営業時間", "営業時間を教えてください。"], ["所在地", "場所を教えてください。"], ["連絡先", "連絡先を教えてください。"]],
            general: [["おすすめ", "おすすめの料理を教えてください。"], ["注文方法", "注文方法を教えてください。"], ["予約方法", "予約方法を教えてください。"]]
        }
    };

    let root = null;
    let panel = null;
    let launcher = null;
    let messages = null;
    let suggestions = null;
    let input = null;
    let sendButton = null;
    let typing = null;
    let typingTimer = 0;
    let pending = false;
    let isOpen = false;
    let returnFocus = null;
    let closeTimer = 0;
    let volatileContext = null;

    function language() {
        return window.getSiteLanguage?.() === "ja" ? "ja" : "en";
    }

    function byId(id) {
        return document.getElementById(id);
    }

    function safeReadHistory() {
        try {
            const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "[]");
            if (!Array.isArray(saved)) return [];
            return saved
                .filter(entry => entry && ["user", "assistant"].includes(entry.role) && typeof entry.text === "string")
                .slice(-MAX_HISTORY)
                .map(entry => ({ role: entry.role, text: entry.text.slice(0, MAX_MESSAGE_LENGTH), language: entry.language === "ja" ? "ja" : "en" }));
        } catch (error) {
            return [];
        }
    }

    function saveHistory(history) {
        try {
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(history.slice(-MAX_HISTORY)));
        } catch (error) {
            // Conversation display remains available without browser storage.
        }
    }

    function readContext() {
        try {
            const value = JSON.parse(sessionStorage.getItem(CONTEXT_KEY) || "null");
            if (!value || typeof value !== "object") return volatileContext || {};
            return value;
        } catch (error) {
            return volatileContext || {};
        }
    }

    function saveContext(value) {
        if (!value || typeof value !== "object") return;
        volatileContext = value;
        try {
            sessionStorage.setItem(CONTEXT_KEY, JSON.stringify(value));
        } catch (error) {
            // A short-lived in-memory context is used when storage is unavailable.
        }
    }

    function currentHistory() {
        return [...messages.querySelectorAll(".rd-chatbot-message[data-role]")].map(element => ({
            role: element.dataset.role,
            text: element.querySelector(".rd-chatbot-bubble")?.textContent || "",
            language: element.lang === "ja" ? "ja" : "en"
        })).filter(entry => entry.text).slice(-MAX_HISTORY);
    }

    function formatMoney(value) {
        return `¥${Number(value || 0).toLocaleString("ja-JP")}`;
    }

    function normalized(value) {
        return String(value || "").toLocaleLowerCase().normalize("NFKC").replace(/[^\p{L}\p{N}]+/gu, "");
    }

    function editDistance(left, right) {
        if (left === right) return 0;
        if (!left.length) return right.length;
        if (!right.length) return left.length;
        let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
        for (let i = 1; i <= left.length; i += 1) {
            const current = [i];
            for (let j = 1; j <= right.length; j += 1) {
                current[j] = Math.min(
                    current[j - 1] + 1,
                    previous[j] + 1,
                    previous[j - 1] + (left[i - 1] === right[j - 1] ? 0 : 1)
                );
            }
            previous = current;
        }
        return previous[right.length];
    }

    function matchesAlias(source, term) {
        const raw = String(source || "").toLocaleLowerCase().normalize("NFKC");
        const alias = String(term || "").toLocaleLowerCase().normalize("NFKC").trim();
        if (!alias) return false;
        if (/^[a-z0-9][a-z0-9 &'’-]*$/i.test(alias)) {
            const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
            if (new RegExp(`(^|[^a-z0-9])${escaped}(?=$|[^a-z0-9])`, "i").test(raw)) return true;
            const aliasWords = alias.match(/[a-z0-9]+/g) || [];
            const words = raw.match(/[a-z0-9]+/g) || [];
            if (aliasWords.length === 1 && aliasWords[0].length >= 6) {
                const threshold = aliasWords[0].length >= 9 ? 2 : 1;
                return words.some(word => word.length >= 5 && Math.abs(word.length - aliasWords[0].length) <= threshold && editDistance(word, aliasWords[0]) <= threshold);
            }
            if (aliasWords.length > 1 && words.length >= aliasWords.length) {
                for (let start = 0; start <= words.length - aliasWords.length; start += 1) {
                    let fuzzyCount = 0;
                    const phraseMatches = aliasWords.every((target, index) => {
                        const candidate = words[start + index];
                        if (candidate === target) return true;
                        if (candidate.length < 4 || target.length < 4 || Math.abs(candidate.length - target.length) > 1 || editDistance(candidate, target) > 1) return false;
                        fuzzyCount += 1;
                        return fuzzyCount <= Math.min(2, aliasWords.length);
                    });
                    if (phraseMatches) return true;
                }
            }
            return false;
        }
        return normalized(raw).includes(normalized(alias));
    }

    function includesAny(source, terms) {
        return terms.some(term => matchesAlias(source, term));
    }

    function menuItems() {
        return window.ROYAL_DINER_CHATBOT_KNOWLEDGE?.getMenuItems?.() || [];
    }

    function itemSearchText(item) {
        return [item.name, item.localizedName, item.category, item.localizedCategory, item.description,
            item.localizedDescription, item.details, item.localizedDetails].join(" ");
    }

    function ingredientSearchText(item) {
        return [item.name, item.localizedName, item.description, item.localizedDescription,
            item.details, item.localizedDetails].join(" ");
    }

    function menuAction(lang = language()) {
        return [{ label: COPY[lang].links.menu, href: "menu.html" }];
    }

    function orderAction(lang = language(), target = "") {
        return [{ label: target === "orders" ? COPY[lang].links.orders : COPY[lang].links.order, href: target === "orders" ? "order.html#orders" : "order.html#checkout" }];
    }

    function reservationAction(lang = language(), target = "") {
        return [{ label: target === "reservations" ? COPY[lang].links.reservations : COPY[lang].links.reservation, href: "reservation.html" }];
    }

    function aboutActions(lang = language(), anchor = "access") {
        return [{ label: COPY[lang].links.about, href: `about.html#${anchor}` }];
    }

    function response(answer, actions = [], context = null, suggestionTopic = "") {
        const lang = language();
        const topic = suggestionTopic || context?.topic || "general";
        const prompts = TOPIC_SUGGESTIONS[lang][topic] || TOPIC_SUGGESTIONS[lang].general;
        return { text: answer, actions, context, suggestions: prompts };
    }

    function itemSummary(item, lang = language()) {
        if (!item) return "";
        const name = lang === "ja" ? item.localizedName : item.name;
        const description = lang === "ja" ? item.localizedDescription : item.description;
        const details = lang === "ja" ? item.localizedDetails : item.details;
        const lines = [`${name} — ${formatMoney(item.price)}`];
        if (description) lines.push(description);
        if (details && details !== description) lines.push(lang === "ja" ? `主な内容：${details}` : `Menu details: ${details}`);
        return lines.join("\n");
    }

    function findExactMenuItem(query, items) {
        const normalizedQuery = normalized(query);
        const queryTokens = String(query || "").toLocaleLowerCase().normalize("NFKC").match(/[\p{L}\p{N}]+/gu) || [];
        const stopWords = new Set(["show", "me", "the", "a", "an", "what", "is", "in", "tell", "about", "please", "menu", "dish", "dishes", "with", "some", "do", "you", "have", "any", "i", "want", "find", "get", "for", "under", "below", "less", "than", "and", "between", "from", "to", "of", "without", "no", "exclude", "excluding", "avoid", "free", "of", "cheap", "cheaper", "budget"]);
        const keyTokens = queryTokens.filter(token => !stopWords.has(token) && !/^\d+$/.test(token));
        if (!normalizedQuery || !keyTokens.length) return null;
        const direct = items.map(item => {
            const names = [item.name, item.localizedName].filter(Boolean).map(normalized).filter(name => name.length >= 5);
            const score = names.reduce((best, name) => normalizedQuery.includes(name) ? Math.max(best, name.length + 100) : best, 0);
            return { item, score };
        }).filter(entry => entry.score > 0).sort((a, b) => b.score - a.score);
        if (direct.length) return direct[0].item;

        const fuzzy = [];
        items.forEach(item => {
            const nameTokens = [item.name, item.localizedName].filter(Boolean)
                .flatMap(name => name.toLocaleLowerCase().normalize("NFKC").match(/[\p{L}\p{N}]+/gu) || [])
                .filter(token => token.length >= 5);
            const matched = keyTokens.filter(token => nameTokens.some(nameToken => token === nameToken
                || (token.length >= 6 && Math.abs(token.length - nameToken.length) <= 1 && editDistance(token, nameToken) <= 1)));
            if (matched.length && (keyTokens.length === 1 || matched.length === keyTokens.length)) {
                fuzzy.push({ item, score: matched.length });
            }
        });
        fuzzy.sort((a, b) => b.score - a.score);
        if (!fuzzy.length) return null;
        const highest = fuzzy.filter(entry => entry.score === fuzzy[0].score);
        return highest.length === 1 ? highest[0].item : null;
    }

    function findItemById(id, items) {
        return items.find(item => item.id === id) || null;
    }

    function categoryMatch(query) {
        const rules = window.ROYAL_DINER_CHATBOT_KNOWLEDGE?.categoryAliases || [];
        return rules.find(rule => rule.terms.some(term => matchesAlias(query, term))) || null;
    }

    function ingredientRulesMatch(query) {
        const rules = window.ROYAL_DINER_CHATBOT_KNOWLEDGE?.ingredientAliases || [];
        return rules.filter(rule => rule.terms.some(term => matchesAlias(query, term)));
    }

    function priceFilterFromQuery(query) {
        const value = String(query || "").toLocaleLowerCase().normalize("NFKC");
        const number = "([0-9][0-9,]*)";
        const range = value.match(new RegExp(`(?:between|from|間で|\u304b\u3089)\\s*[¥￥]?\\s*${number}\\s*(?:and|to|[-〜～])\\s*[¥￥]?\\s*${number}`, "i"));
        if (range) {
            const first = Number(range[1].replace(/,/g, ""));
            const second = Number(range[2].replace(/,/g, ""));
            if (Number.isFinite(first) && Number.isFinite(second)) return { min: Math.min(first, second), max: Math.max(first, second) };
        }
        const hasUpper = /\b(under|below|less than|up to|at most|within|budget|no more than|cheaper than)\b|以下|以内|未満|まで/.test(value);
        const hasLower = /\b(over|above|more than|at least|from)\b|以上|超える|より高い/.test(value);
        if (!hasUpper && !hasLower) return null;
        const match = value.match(/[¥￥]?\s*(\d[\d,]*)\s*(?:yen|円)?/i);
        if (!match) return null;
        const amount = Number(match[1].replace(/,/g, ""));
        if (!Number.isFinite(amount) || amount <= 0) return null;
        return hasLower && !hasUpper ? { min: amount, max: null } : { min: null, max: amount };
    }

    function priceFilterText(filter, lang) {
        if (!filter) return "";
        if (filter.min !== null && filter.max !== null) return lang === "ja"
            ? `${formatMoney(filter.min)}～${formatMoney(filter.max)}`
            : `${formatMoney(filter.min)}–${formatMoney(filter.max)}`;
        if (filter.min !== null) return lang === "ja" ? `${formatMoney(filter.min)}以上` : `at least ${formatMoney(filter.min)}`;
        if (filter.max !== null) return lang === "ja" ? `${formatMoney(filter.max)}以下` : `${formatMoney(filter.max)} or less`;
        return "";
    }

    function negatedIngredientRulesMatch(query) {
        const raw = String(query || "").toLocaleLowerCase().normalize("NFKC");
        const rules = window.ROYAL_DINER_CHATBOT_KNOWLEDGE?.ingredientAliases || [];
        return rules.filter(rule => rule.terms.some(term => {
            const escaped = String(term).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const englishNegation = new RegExp(`(?:\\bwithout\\s+|\\bno\\s+|\\bexcluding\\s+|\\bexclude\\s+|\\bavoid\\s+|\\bfree\\s+of\\s+|\\bdo not want\\s+|\\bdon't want\\s+)${escaped}(?=$|[^a-z])`, "i");
            return englishNegation.test(raw) || raw.includes(`${term}なし`) || raw.includes(`${term}抜き`) || raw.includes(`${term}を含まない`);
        }));
    }

    function filterMenuItems(query, items) {
        const category = categoryMatch(query);
        const ingredientRules = ingredientRulesMatch(query);
        const negativeRules = negatedIngredientRulesMatch(query);
        const positiveRules = ingredientRules.filter(rule => !negativeRules.includes(rule));
        const price = priceFilterFromQuery(query);
        let found = [...items];
        if (category) found = found.filter(item => item.category === category.category);
        if (positiveRules.length) {
            const requireAll = includesAny(query, ["both", "all of these", "and both", "with both", "両方", "すべて含む"])
                || (positiveRules.length > 1 && includesAny(query, [" and ", "と", "および"]) && !includesAny(query, [" or ", "either"]));
            found = found.filter(item => requireAll
                ? positiveRules.every(rule => includesAny(ingredientSearchText(item), rule.search))
                : positiveRules.some(rule => includesAny(ingredientSearchText(item), rule.search)));
        }
        if (negativeRules.length) {
            found = found.filter(item => !negativeRules.some(rule => includesAny(ingredientSearchText(item), rule.search)));
        }
        if (price?.min !== null && price?.min !== undefined) found = found.filter(item => item.price >= price.min);
        if (price?.max !== null && price?.max !== undefined) found = found.filter(item => item.price <= price.max);
        return { found, category, ingredientRules: positiveRules, negativeRules, price };
    }

    function formatItemList(items, lang, limit = 5) {
        return items.slice(0, limit).map(item => {
            const name = lang === "ja" ? item.localizedName : item.name;
            return `• ${name} — ${formatMoney(item.price)}`;
        }).join("\n");
    }

    function formatRecommendationList(items, lang) {
        return items.map(item => {
            const name = lang === "ja" ? item.localizedName : item.name;
            const description = lang === "ja" ? item.localizedDescription : item.description;
            return `• ${name} — ${formatMoney(item.price)}\n  ${description || ""}`.trimEnd();
        }).join("\n");
    }

    function lastOrderTime(endTime, minutesBefore) {
        const [hours, minutes] = endTime.split(":").map(Number);
        const date = new Date(2000, 0, 1, hours, minutes - minutesBefore);
        return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
    }

    function hoursAnswer(data, lang, specific = "") {
        const periods = data.hours.periods;
        const lines = periods.map(period => {
            const last = lastOrderTime(period.end, data.hours.lastOrderMinutesBeforeClosing);
            return lang === "ja"
                ? `${period.name === "Lunch" ? "ランチ" : "ディナー"}：${period.start}～${period.end}（ラストオーダー ${last}）`
                : `${period.name}: ${period.start}–${period.end} (last order ${last})`;
        });
        if (specific === "lunch") return lang === "ja" ? lines[0] : lines[0];
        if (specific === "dinner") return lang === "ja" ? lines[1] : lines[1];
        return lang === "ja"
            ? `Webサイトに掲載されている営業時間はこちらです。\n${lines.join("\n")}\n\n祝日や特別な営業日は変更される場合があります。リアルタイムの営業状況や当日の変更を確認する機能はありません。`
            : `Here are the hours published on the website:\n${lines.join("\n")}\n\nHours may change on holidays or special occasions. I cannot verify live opening status or same-day changes.`;
    }

    function isGreeting(q) {
        return includesAny(q, ["hello", "hi", "hey", "hiya", "howdy", "yo", "good morning", "good afternoon", "good evening", "こんにちは", "こんばんは", "おはよう", "はじめまして"]);
    }

    function isFollowUp(q) {
        const value = String(q || "").trim();
        return /^(and\b|also\b|what about\b|how about\b|does that\b|is that\b|can that\b|can i\b|could i\b|what if\b|then\b|which one\b|what about those\b|tell me more\b|more\b|anything else\b|show me more\b|how far\b|how much\b)/i.test(value)
            || includesAny(value, ["that", "those", "them", "it", "same", "another", "other ones", "cheaper", "cheapest", "most expensive", "first one", "first dish", "number one", "what's in", "which one", "more expensive", "can i schedule that", "can i schedule it", "schedule that", "schedule it", "how far ahead", "how much extra", "もっと", "それ", "それも", "他には", "ほかには", "その場合", "含まれますか", "それについて", "最初の料理", "何時間前"]);
    }

    function extractPartySize(query, allowBareNumber = false) {
        const value = String(query || "").toLocaleLowerCase().normalize("NFKC");
        const explicit = value.match(/(?:party\s+of\s+|for\s+)?(\d{1,2})\s*(?:people|persons|guests|pax|person|guest|名|人)/i);
        if (explicit) return Number(explicit[1]);
        const contextual = value.match(/(?:party\s+of|table\s+for|reserve\s+for|reservation\s+for|book\s+for)\s*(\d{1,2})\b/i);
        if (contextual) return Number(contextual[1]);
        if (allowBareNumber) {
            const follow = value.match(/^(?:what about|how about|and|for|maybe|then)?\s*(\d{1,2})\s*\??$/i);
            if (follow) return Number(follow[1]);
        }
        return null;
    }

    function reservationPartyAnswer(size, data, lang) {
        const min = data.reservation.minimumGuests;
        const max = data.reservation.maximumGuests;
        const large = data.reservation.largePartyMinimum;
        const notice = data.reservation.largePartyNoticeHours;
        if (size < min || size > max) {
            return lang === "ja"
                ? `予約フォームで選べる人数は${min}～${max}名です。${size}名は設定範囲外です。`
                : `The reservation form accepts ${min}–${max} guests. A party of ${size} is outside that range.`;
        }
        return lang === "ja"
            ? `${size}名での予約はフォームの人数範囲内です。${size >= large ? `ただし${large}名以上のため、予約日時の少なくとも${notice}時間前に手続きする必要があります。` : `この人数には、サイト上で個別の事前予約期限は設定されていません。`}空き状況は日付と時間を選んだあとに表示されますが、ブラウザー内のデモデータに基づくもので、実際の空席情報ではありません。`
            : `A party of ${size} is within the form's ${min}–${max}-guest range. ${size >= large ? `Because it is ${large} or more, the form requires at least ${notice} hours' notice.` : "The website does not state a separate advance-booking deadline for this party size."} The form shows simulated availability after you choose a date and time; it is based on demo data in this browser, not live restaurant availability.`;
    }

    function dietaryWarning(lang) {
        return lang === "ja"
            ? "食材の記載から一部の材料を探すことはできますが、完全なアレルゲン表示や交差接触の情報はありません。アレルギー、ハラル、ベジタリアン、ヴィーガン、グルテンフリーなどへの適合は確認できません。安全性を判断するために、このチャットの回答を使用しないでください。"
            : "I can search ingredients mentioned in dish descriptions, but the site does not provide complete allergen declarations or cross-contact information. I cannot verify whether dishes are safe for allergies or suitable for halal, vegetarian, vegan or gluten-free diets. Do not rely on this chat to make a dietary safety decision.";
    }

    function mobileOrderAnswer(data, lang, withHoursContext = false) {
        if (lang === "ja") {
            const prefix = withHoursContext
                ? "先ほどの営業時間は店舗の掲載営業時間です。モバイル注文・オンライン注文専用の営業時間はWebサイトに記載されていません。\n\n"
                : "Webサイトには専用アプリではなく、ご注文ページがあります。スマートフォンのブラウザーからページを開いて操作できますが、注文機能はデモです。\n\n";
            return prefix + `ご注文ページではデリバリー（配送料${formatMoney(data.order.deliveryFee)}）、テイクアウト、店内飲食を選べます。実際の注文は店舗へ送信されず、配達や受け取りも行われません。`;
        }
        const prefix = withHoursContext
            ? "The hours above are the restaurant's published business hours. The website does not specify separate mobile or online ordering hours.\n\n"
            : "The website has an Order page rather than a separate mobile app. You can open the website's order form in a phone browser, but the ordering feature is a demo.\n\n";
        return prefix + `The Order page offers Delivery (a ${formatMoney(data.order.deliveryFee)} fee), Pickup and Eat-in. No order is sent to a restaurant, and no delivery or collection is actually fulfilled.`;
    }

    function menuContext(items, topic = "menu", extra = {}) {
        const candidateIds = items.map(item => item.id).slice(0, 100);
        return { topic, candidateIds, visibleIds: candidateIds.slice(0, 5), offset: 5, ...extra };
    }

    function cartSummaryReply(knowledge, data, lang) {
        const cart = knowledge?.getCartSummary?.() || { items: [], itemCount: 0, subtotal: 0 };
        if (!cart.items.length) {
            return response(lang === "ja"
                ? "カートは空です。メニューページで料理を選び、「カートに追加」を押すとここに表示されます。"
                : "Your cart is empty at the moment. Browse the Menu page and use Add to Cart; your selected dishes will appear in the cart.", menuAction(lang), { topic: "cart" }, "menu");
        }
        const lines = cart.items.map(item => `• ${lang === "ja" ? item.localizedName : item.name} × ${item.quantity} — ${formatMoney(item.lineTotal)}`);
        const totalText = lang === "ja" ? `小計：${formatMoney(cart.subtotal)}` : `Subtotal: ${formatMoney(cart.subtotal)}`;
        const note = lang === "ja"
            ? `\n\nデリバリーを選択すると、注文画面で配送料${formatMoney(data.order.deliveryFee)}が加算されます。`
            : `\n\nIf you choose Delivery, the Order page adds a ${formatMoney(data.order.deliveryFee)} delivery fee.`;
        return response(`${lang === "ja" ? `カートには${cart.itemCount}点の商品があります。` : `Your cart has ${cart.itemCount} item(s).`}\n${lines.join("\n")}\n${totalText}${note}`, orderAction(lang), { topic: "cart" }, "order");
    }

    function getReply(rawMessage) {
        const lang = language();
        const query = String(rawMessage || "").trim();
        const q = query.toLocaleLowerCase().normalize("NFKC");
        const compact = normalized(query);
        const knowledge = window.ROYAL_DINER_CHATBOT_KNOWLEDGE;
        const data = knowledge?.restaurant;
        const items = menuItems();
        const previous = readContext();
        const price = priceFilterFromQuery(query);

        if (!query) return response(lang === "ja" ? "メッセージを入力してください。" : "Type a message and I'll do my best to help.");

        if (includesAny(q, ["what is in my cart", "what's in my cart", "show my cart", "cart contents", "cart summary", "cart total", "cart items", "my cart right now", "カートの中", "カートの内容", "カートを見せて", "カートの合計"])) {
            return cartSummaryReply(knowledge, data, lang);
        }

        if (isGreeting(q)) return response(lang === "ja"
            ? "こんにちは！今日は何をお探しですか？メニュー選びでも、ご注文やご予約についてでも、お気軽に聞いてください。"
            : "Hi there! What can I help you explore today? We can look at the menu, talk through ordering or reservations, or just figure out what sounds good.");

        if (includesAny(q, ["why are you angry", "why are you so angry", "why so angry", "are you angry", "are you mad", "are you upset", "mad at me", "you sound angry", "you sound annoyed", "you sound rude", "you're rude", "you are rude", "relax", "calm down", "怒ってる", "怒っていますか", "怖い言い方", "感じ悪い"])) {
            return response(lang === "ja"
                ? "怒っていませんよ。私は感情を持たないプログラムですが、文章が少しかたい印象になることはあります。もう少し気軽な言い方で案内しますね。何を知りたいですか？"
                : "Not at all. I don't have feelings, but my wording can come across a little stiff sometimes. I'll keep things more relaxed. What would you like to know?");
        }

        if (includesAny(q, ["how are you", "how's it going", "what's up", "how do you do", "are you okay", "how is your day", "元気", "調子はどう"])) {
            return response(lang === "ja"
                ? "順調です。メニューや店舗情報を案内する準備はできています。今日は何を見てみましょうか？"
                : "Running smoothly and ready to help. Want to look at the menu, plan an order or check something about the restaurant?");
        }

        if (includesAny(q, ["thank you", "thanks", "thx", "appreciate it", "that helped", "perfect thanks", "助かりました", "ありがとう", "ありがとうございます", "感謝"])) {
            return response(lang === "ja"
                ? "どういたしまして！ほかにも気になることがあれば聞いてください。"
                : "You're welcome! Let me know what else you're curious about.");
        }

        if (includesAny(q, ["goodbye", "bye", "see you", "gotta go", "またね", "さようなら", "失礼します"])) {
            return response(lang === "ja"
                ? "ご利用ありがとうございます。よい一日をお過ごしください！"
                : "Thanks for stopping by ROYAL DINER. Have a good one, and take care!");
        }

        if (includesAny(q, ["surprise me", "i am hungry", "i'm hungry", "im hungry", "cant decide", "can't decide", "not sure what to eat", "what should i eat", "feed me", "お腹すいた", "おなかすいた", "何を食べよう", "決められない", "迷っています"])) {
            const picks = items.filter(item => item.royalSelection).sort((a, b) => a.price - b.price);
            const pick = picks[0];
            if (pick) {
                return response(lang === "ja"
                    ? `それなら、まずはこちらはいかがですか？
${itemSummary(pick, lang)}

ほかにも、予算・食べたい食材・ご飯ものやパスタなどの気分に合わせて探せます。`
                    : `Let's start with a featured comfort-food pick.
${itemSummary(pick, lang)}

I can also narrow things down by budget, ingredient, or the kind of meal you're in the mood for—rice, pasta, curry, something sweet, and so on.`, menuAction(lang), menuContext([pick], "dish", { lastItemId: pick.id }), "menu");
            }
        }

        if (includesAny(q, ["tell me a joke", "make me laugh", "joke", "冗談", "笑わせて", "面白い話"])) {
            return response(lang === "ja"
                ? "オムライスが人気なのはなぜでしょう？いつもみんなの期待をふんわり包んでいるからです。"
                : "Why did the omurice get invited to every party? Because it always knows how to wrap things up nicely.");
        }

        if (includesAny(q, ["something filling", "hearty meal", "comfort food", "something light", "light meal", "something sweet", "something to drink", "a drink", "dessert", "甘いもの", "軽めの食事", "ボリューム", "飲み物", "デザート"])) {
            const category = categoryMatch(q);
            if (category) {
                const found = items.filter(item => item.category === category.category).sort((a, b) => a.price - b.price);
                return response(lang === "ja"
                    ? `${CATEGORY_COPY.ja[category.category] || category.category}から、価格の低い順にご紹介します。
${formatItemList(found, lang, 5)}${found.length > 5 ? "\nほかにも候補があります。「もっと見せて」と聞いてください。" : ""}`
                    : `Here are a few ${category.category.toLowerCase()} options, starting with the lower-priced choices.
${formatItemList(found, lang, 5)}${found.length > 5 ? "\nThere are more matches—ask me to show more." : ""}`, menuAction(lang), menuContext(found, "menu-results"), "menu");
            }
            return response(lang === "ja"
                ? "気分に合わせて探せます。ご飯もの、パスタ、肉料理、デザート、ドリンクなど、ジャンルや予算を教えてください。"
                : "I can help narrow it down. Are you in the mood for rice, pasta, a meat dish, dessert or a drink? A budget also helps. I won't guess about nutrition or dietary suitability, but I can search the menu descriptions.", menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["is this real", "is it real", "is the restaurant real", "is this a real restaurant", "is this a real order", "is this a real booking", "does this actually work", "will the restaurant receive", "本物ですか", "実際の店舗", "本当に送信", "実際に予約", "本当に注文"])) {
            return response(lang === "ja"
                ? "ROYAL DINERは卒業制作のために作られた架空のレストランです。メニュー、価格、連絡先、注文、配達、受け取り、予約はデモ用です。情報はブラウザー内に保存され、実際の店舗へ送信されません。支払いも発生しません。"
                : "ROYAL DINER is a fictional restaurant created for a graduation project. The menu, prices and contact details are demonstration content. Orders, delivery, pickup and reservations are simulations stored in this browser; nothing is sent to a restaurant and no payment is collected.");
        }

        if (includesAny(q, ["who are you", "your name", "are you human", "are you real", "what are you", "あなたは誰", "名前は", "人間ですか"])) {
            return response(lang === "ja"
                ? "私はROYAL DINERのWebサイトに組み込まれたローカル案内アシスタントです。JavaScriptのルールで質問を分類し、メニューや店舗情報を使って回答します。人間でも生成AIでもありません。"
                : "I'm the ROYAL DINER website assistant. I use programmed JavaScript rules to identify the topic and build answers from the site's menu and restaurant information. I'm not a person or a generative AI model.");
        }

        if (includesAny(q, ["what can you do", "how can you help", "help me", "what can i ask", "topics", "何ができますか", "何を聞けますか", "質問できますか"])) {
            return response(lang === "ja"
                ? "メニュー名・カテゴリー・食材・価格から料理を探したり、おすすめ、営業時間、所在地、連絡先、注文方法、配送料、支払い、予約条件、デモの仕組みについて案内できます。前の回答に続けて「もっと安いものは？」「それには何が入っている？」のように質問することもできます。"
                : "I can search dishes by name, category, ingredients and budget; suggest featured dishes; explain hours, location, contact details, ordering, delivery fees, payment, reservations and the demo. You can also ask follow-ups such as 'What about cheaper ones?' or 'What's in that?'.");
        }

        if (includesAny(q, ["allergy", "allergies", "allergen", "allergic", "vegan", "vegetarian", "gluten free", "gluten-free", "halal", "kosher", "nuts", "peanut", "dairy-free", "lactose", "アレルギー", "卵アレルギー", "小麦", "乳製品", "ナッツ", "ビーガン", "ヴィーガン", "ベジタリアン", "ハラル", "グルテンフリー"])) {
            return response(dietaryWarning(lang), menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["privacy", "stored", "storage", "personal information", "sessionstorage", "localstorage", "where is my data", "送信", "保存", "個人情報", "どこに保存", "サーバー", "プライバシー", "データはどう"])) {
            return response(lang === "ja"
                ? "このWebサイトはデモです。カート、注文、予約、フォームの情報はブラウザー内に保存され、サーバーには送信されません。チャット履歴は現在のタブのsessionStorageに最大30件保存され、タブのセッション終了時に消去されます。「会話を消去」から手動で削除することもできます。"
                : "This website is a demo. Cart, order, reservation and form information is stored in your browser and is not sent to a server. Chat history is stored in sessionStorage for the current tab, up to 30 messages, and is cleared when that tab session ends. You can also remove it with Clear conversation.");
        }

        if (includesAny(q, ["how do you work", "how does this work", "how are answers generated", "are you ai", "artificial intelligence", "generative ai", "chatbot", "chat bot", "api", "人工知能", "生成ai", "どうやって回答", "仕組み", "チャットボット"])) {
            return response(lang === "ja"
                ? "私は生成AIではなく、JavaScriptで動くルールベースの案内チャットです。質問文の言い換えやキーワードを照合し、メニューの元データ、翻訳、店舗情報、注文・予約ルールから回答を組み立てます。会話の直近トピックもセッション中は参照しますが、自由な文章生成や自動学習は行いません。外部AI APIやバックエンドは使用していません。"
                : "I'm not generative AI. I'm a rule-based assistant written in JavaScript. I match wording and synonyms, then build replies from the menu data, translations, restaurant facts and order/reservation rules. I can also use the recent topic during this tab session to understand some follow-up questions. I don't generate unrestricted text or learn automatically, and I don't use an external AI API or backend.");
        }

        if (includesAny(q, ["order by phone", "place an order by phone", "call to order", "telephone order", "phone-in order", "電話注文", "電話で注文", "電話でオーダー"])) {
            return response(lang === "ja"
                ? "電話注文の受付方法はWebサイトに記載されていません。掲載されている電話番号は架空のデモ用連絡先です。サイト内で体験できるのは、ご注文ページのシミュレーションのみです。"
                : "The website does not describe a phone-order service. The listed phone number is fictional demo contact information. The only order flow available on the site is the simulated Order page.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["mobile app", "phone app", "do you have an app", "is there an app", "app for ordering", "download the app", "download app", "android app", "iphone app", "ios app", "アプリ", "専用アプリ"])) {
            return response(lang === "ja"
                ? "専用のスマートフォンアプリはWebサイトに案内されていません。Webサイトのご注文ページをスマートフォンのブラウザーで開いて操作できます。注文機能はデモで、実際の注文は送信されません。"
                : "The website does not provide a dedicated smartphone app. You can open the Order page in a phone browser and use the website's order form. It is a demonstration only; no real order is submitted.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["mobile order", "mobile ordering", "online order", "online orders", "online ordering", "order from my phone", "order on my phone", "smartphone order", "order on mobile", "order using my phone", "モバイル注文", "スマホ注文", "オンライン注文", "スマートフォンから注文", "携帯から注文"])) {
            const hoursContext = previous.topic === "hours" || (isFollowUp(q) && includesAny(q, ["that", "those", "include", "含まれ", "それ"]));
            return response(mobileOrderAnswer(data, lang, hoursContext), [...menuAction(lang), ...orderAction(lang)], { topic: "order" }, "order");
        }

        if (previous.topic === "hours" && isFollowUp(q) && !includesAny(q, ["reserve", "reservation", "book a table", "booking", "予約"])) {
            if (includesAny(q, ["mobile", "online", "phone", "smartphone", "order on my phone", "order from my phone", "モバイル", "スマホ", "オンライン", "携帯"])) {
                return response(mobileOrderAnswer(data, lang, true), [...menuAction(lang), ...orderAction(lang)], { topic: "order" }, "order");
            }
            if (includesAny(q, ["weekend", "weekends", "saturday", "sunday", "weekday", "weekdays", "土日", "週末", "平日", "土曜日", "日曜日"])) {
                return response(lang === "ja"
                    ? "Webサイトには平日・週末ごとの営業時間の違いは掲載されていません。掲載時間はランチ11:00～15:00、ディナー17:00～21:00です。祝日や特別営業日は変更される場合があります。"
                    : "The website does not publish different weekday and weekend schedules. It lists Lunch 11:00–15:00 and Dinner 17:00–21:00. Holiday or special-day changes may apply, but I cannot check them live.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
            }
            if (includesAny(q, ["last order", "last call", "ラストオーダー", "lo time"])) {
                return response(lang === "ja"
                    ? "ラストオーダーは各営業時間の終了30分前です。ランチは14:30、ディナーは20:30です。"
                    : "Last order is 30 minutes before each service period ends: 14:30 for lunch and 20:30 for dinner.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
            }
            if (includesAny(q, ["holiday", "public holiday", "today", "now", "open", "closed", "祝日", "休日", "今日", "今", "営業"])) {
                return response(lang === "ja"
                    ? "通常の掲載営業時間はランチ11:00～15:00、ディナー17:00～21:00です。ただし祝日や特別営業日の変更を確認する機能はありません。"
                    : "The published timetable is Lunch 11:00–15:00 and Dinner 17:00–21:00. The site notes that holiday and special-day hours may change, but it has no live schedule checker.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
            }
        }

        if (previous.topic === "order" && isFollowUp(q)) {
            if (includesAny(q, ["free", "cost", "price", "how much", "what is the price", "payment", "charge", "paid", "pay", "お金", "料金", "支払い", "無料", "いくら"])) {
                return response(lang === "ja"
                    ? `このデモでは支払いは発生しません。デリバリーを選択した場合、画面上の合計には${formatMoney(data.order.deliveryFee)}の配送料が加算されますが、実際に請求されることはありません。`
                    : `No payment is collected in this demo. If you select Delivery, the displayed total includes a ${formatMoney(data.order.deliveryFee)} delivery fee, but you are not charged.`, orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["schedule", "scheduled", "later", "choose a time", "set a time", "pick a time", "時間指定", "後で", "日時を指定"])) {
                return response(lang === "ja"
                    ? `はい。注文フォームでは「できるだけ早く」または「日時を指定」を選べます。指定する日時は現在時刻から少なくとも${data.order.scheduledMinimumLeadMinutes}分後である必要があります。これはデモの入力条件で、実際の配達・調理時間を保証するものではありません。`
                    : `Yes. In the Order form, choose As soon as possible or Schedule for later. The selected time must be at least ${data.order.scheduledMinimumLeadMinutes} minutes in the future. This is a demo form validation rule, not a promise about real preparation or delivery times.`, orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["fee", "extra", "cost more", "delivery charge", "how much", "how much more", "配送料", "追加料金", "いくら追加", "いくらですか"])) {
                return response(lang === "ja"
                    ? `追加料金として掲載されているのはデリバリーの配送料${formatMoney(data.order.deliveryFee)}です。ピックアップと店内飲食には、このデモ上の配送料は加算されません。`
                    : `The listed extra charge is the ${formatMoney(data.order.deliveryFee)} Delivery fee. Pickup and Eat-in do not add that delivery fee in this demo.`, orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["cancel", "cancel it", "cancel that", "change my order", "edit my order", "modify my order", "キャンセル", "注文を変更", "注文をキャンセル"])) {
                return response(lang === "ja"
                    ? "確定済みの注文は、ステータスが「Order placed」の間であればMy Ordersからキャンセルできます。注文内容を編集する機能はありません。キャンセル後も実際の店舗への連絡や返金処理は発生しません。"
                    : "A placed demo order can be cancelled from My Orders while its status is still Order placed (received). The demo does not provide an edit function. No restaurant is contacted and no refund is processed because no payment was taken.", orderAction(lang, "orders"), { topic: "order" }, "order");
            }
            if (includesAny(q, ["track", "tracking", "where is it", "where is my order", "delivery status", "配達状況", "追跡", "今どこ"])) {
                return response(lang === "ja"
                    ? "リアルタイムの配達追跡や店舗からのステータス更新はありません。My Ordersでは、このブラウザーに保存されたデモ注文とその表示ステータスを確認できます。"
                    : "There is no live delivery tracking or status update from a restaurant. My Orders can show the demo order record and its displayed status saved in this browser.", orderAction(lang, "orders"), { topic: "order" }, "order");
            }
            if (includesAny(q, ["app", "application", "download", "モバイルアプリ", "アプリ"])) {
                return response(lang === "ja"
                    ? "専用アプリは案内されていません。スマートフォンのブラウザーでWebサイトを開き、ご注文ページを利用できます。ただし注文はデモで、実際には送信されません。"
                    : "There is no dedicated app described on the website. You can open the site in your phone's browser and use the Order page, but the order flow is only a demo.", orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["what information", "what details", "which fields", "what do i need", "required fields", "phone number", "address", "email", "郵便番号", "入力", "必要な情報", "何を入力"])) {
                return response(lang === "ja"
                    ? "注文フォームでは氏名と電話番号が必須です。メールアドレスは任意です。デリバリーでは住所が必須で、郵便番号は任意です。店内飲食のテーブル番号と注文メモも任意です。"
                    : "The order form requires your full name and telephone number. Email is optional. Delivery requires an address, while the postal code is optional. The Eat-in table number and order notes are also optional.", orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["outside tokyo", "outside the area", "delivery area", "where do you deliver", "deliver to", "delivery distance", "deliver outside", "配達エリア", "配達範囲", "どこまで配達"])) {
                return response(lang === "ja"
                    ? "配達エリアや対象地域はWebサイトに記載されていません。デリバリーはデモ機能で、実際の配達は行われません。"
                    : "The website does not specify a delivery area or delivery distance, so I cannot confirm whether any particular address is covered. Delivery is a demo option only; no real delivery is provided.", orderAction(lang), { topic: "order" }, "order");
            }
            if (includesAny(q, ["collection", "collect", "takeout", "take out", "dine in", "dining in", "eat here", "pickup", "pick up", "takeaway", "take away", "delivery", "eat in", "eat-in", "店内", "持ち帰り", "テイクアウト", "配達", "受け取り"])) {
                return response(lang === "ja"
                    ? `注文方法は3種類です。デリバリー（配送料${formatMoney(data.order.deliveryFee)}、住所入力が必要）、ピックアップ（店舗で受け取り）、店内飲食（テーブル番号は任意）から選べます。いずれもデモで、実際の注文は送信されません。`
                    : `There are three demo order types: Delivery (a ${formatMoney(data.order.deliveryFee)} fee and a required address), Pickup (collect from the restaurant), and Eat-in (table number optional). None of these requests is sent to a real restaurant.`, orderAction(lang), { topic: "order" }, "order");
            }
        }

        if (previous.topic === "reservation" && isFollowUp(q)) {
            const followPartySize = extractPartySize(q, true);
            if (followPartySize !== null && (includesAny(q, ["people", "person", "guest", "party", "名", "人", "what about", "how about", "and"]) || /^\s*\d{1,2}\s*\??$/.test(q))) {
                return response(reservationPartyAnswer(followPartySize, data, lang), reservationAction(lang), { topic: "reservation", partySize: followPartySize }, "reservation");
            }
            if (includesAny(q, ["cancel", "edit", "change", "update", "modify", "キャンセル", "変更", "編集", "取り消し"])) {
                return response(lang === "ja"
                    ? "予約ページのMy Reservationsから、今後の予約を編集またはキャンセルできます。過去の予約は履歴として確認できます。この操作もブラウザー内のデモデータだけを変更します。"
                    : "Open My Reservations on the Reservation page to edit or cancel an upcoming demo reservation. Past reservations remain available as history. This only changes the demo record stored in your browser.", reservationAction(lang, "reservations"), { topic: "reservation" }, "reservation");
            }
            if (includesAny(q, ["cost", "price", "fee", "charge", "payment", "free", "how much", "料金", "費用", "支払い", "無料", "いくら"])) {
                return response(lang === "ja"
                    ? "この予約デモでは料金の請求や支払いは発生しません。実際のレストラン予約ではないため、コース料金やキャンセル料などの情報もありません。"
                    : "The reservation demo does not charge or collect payment. Because this is not a real restaurant booking, the website does not provide meal prices, deposits or cancellation fees for a real visit.", reservationAction(lang), { topic: "reservation" }, "reservation");
            }
            if (includesAny(q, ["today", "tomorrow", "date", "past date", "when can i book", "今日", "明日", "日付", "予約日は"])) {
                return response(lang === "ja"
                    ? "予約フォームでは今日または未来の日付を選べます。過去の日時は選択できません。日付と人数を選ぶと、ブラウザー内のデモ予約状況に基づいて時間枠が更新されます。実際の空席確認ではありません。"
                    : "The reservation form accepts today or a future date; past dates and times cannot be selected. Once you choose a date and party size, the time choices update using demo bookings stored in this browser. This is not a live availability check.", reservationAction(lang), { topic: "reservation" }, "reservation");
            }
            if (includesAny(q, ["how far ahead", "how early", "advance notice", "notice period", "in advance", "how much notice", "何日前", "何時間前", "どれくらい前", "何時間先"])) {
                return response(lang === "ja"
                    ? `${data.reservation.largePartyMinimum}名以上のグループは、予約日時の少なくとも${data.reservation.largePartyNoticeHours}時間前に手続きする必要があります。${data.reservation.minimumGuests}～${data.reservation.largePartyMinimum - 1}名について、別の事前予約期限はWebサイトに記載されていません。`
                    : `Groups of ${data.reservation.largePartyMinimum} or more need at least ${data.reservation.largePartyNoticeHours} hours' notice. The website does not state a separate advance-booking deadline for groups of ${data.reservation.minimumGuests}–${data.reservation.largePartyMinimum - 1}.`, reservationAction(lang), { topic: "reservation" }, "reservation");
            }
            if (includesAny(q, ["what times", "which times", "time slots", "what time", "予約時間", "何時", "時間枠"])) {
                return response(lang === "ja"
                    ? `予約フォームには${data.reservation.timeSlots.length}個の時間枠があり、10:00～21:00の毎正時から選べます。選択できる枠は日付、人数、現在時刻、ブラウザー内のデモ予約状況によって変わります。実際の空席情報ではありません。`
                    : `The reservation form has ${data.reservation.timeSlots.length} hourly slots, from ${data.reservation.timeSlots[0]} through ${data.reservation.timeSlots[data.reservation.timeSlots.length - 1]}. Availability changes with the date, party size, current time and demo bookings stored in this browser; it is not live restaurant availability.`, reservationAction(lang), { topic: "reservation" }, "reservation");
            }
        }

        if (previous.topic === "menu-results" && isFollowUp(q)) {
            const previousItems = (previous.candidateIds || []).map(id => findItemById(id, items)).filter(Boolean);
            if (previousItems.length && includesAny(q, ["cheapest", "cheaper", "lowest", "least expensive", "安い", "一番安い", "最安", "安め"])) {
                const sorted = [...previousItems].sort((a, b) => a.price - b.price);
                const pick = sorted[0];
                return response(lang === "ja"
                    ? `先ほどの候補の中で一番安いのはこちらです。\n${itemSummary(pick, lang)}`
                    : `The lowest-priced option among those results is:\n${itemSummary(pick, lang)}`, menuAction(lang), menuContext([pick], "dish", { lastItemId: pick.id }), "menu");
            }
            if (previousItems.length && includesAny(q, ["most expensive", "highest", "priciest", "高い", "一番高い", "最高額"])) {
                const sorted = [...previousItems].sort((a, b) => b.price - a.price);
                const pick = sorted[0];
                return response(lang === "ja"
                    ? `先ほどの候補の中で一番高い料理はこちらです。\n${itemSummary(pick, lang)}`
                    : `The highest-priced option among those results is:\n${itemSummary(pick, lang)}`, menuAction(lang), menuContext([pick], "dish", { lastItemId: pick.id }), "menu");
            }
            if (previousItems.length && includesAny(q, ["more", "more options", "show more", "other ones", "anything else", "another", "next", "ほかの候補", "もっと", "他の", "ほかの", "追加で"])) {
                const start = Number(previous.offset) || 5;
                const next = previousItems.slice(start, start + 5);
                if (!next.length) return response(lang === "ja" ? "表示できる候補はこれで最後です。別の食材や予算でも探せます。" : "That's all the matching items in this set. I can also search by another ingredient or budget.", menuAction(lang), previous, "menu");
                return response((lang === "ja" ? "続きはこちらです。\n" : "Here are the next matches.\n") + formatItemList(next, lang, 5), menuAction(lang), { ...previous, visibleIds: next.map(item => item.id), offset: start + 5 }, "menu");
            }
            if (previousItems.length && includesAny(q, ["first one", "first dish", "number one", "the first", "それ", "最初", "一番目", "詳しく", "details", "what's in", "ingredients"])) {
                const visibleItems = (previous.visibleIds || previous.candidateIds || []).map(id => findItemById(id, items)).filter(Boolean);
                const pick = visibleItems[0] || previousItems[0];
                return response(itemSummary(pick, lang), menuAction(lang), menuContext([pick], "dish", { lastItemId: pick.id, relatedCandidateIds: previous.candidateIds || [], relatedVisibleIds: previous.visibleIds || [] }), "menu");
            }
        }

        if (previous.topic === "dish" && Array.isArray(previous.relatedCandidateIds) && previous.relatedCandidateIds.length && isFollowUp(q)
            && includesAny(q, ["cheapest", "cheaper", "lowest", "least expensive", "most expensive", "highest", "priciest", "安い", "一番安い", "最安", "高い", "一番高い"])) {
            const related = previous.relatedCandidateIds.map(id => findItemById(id, items)).filter(Boolean);
            if (related.length) {
                const descending = includesAny(q, ["most expensive", "highest", "priciest", "高い", "一番高い"]);
                related.sort((a, b) => descending ? b.price - a.price : a.price - b.price);
                const pick = related[0];
                return response(lang === "ja"
                    ? `先ほどの候補の中で${descending ? "一番高い" : "一番安い"}料理はこちらです。\n${itemSummary(pick, lang)}`
                    : `Among the options we were looking at, this is the ${descending ? "highest" : "lowest"}-priced one:\n${itemSummary(pick, lang)}`, menuAction(lang), menuContext([pick], "dish", { lastItemId: pick.id }), "menu");
            }
        }

        if (previous.topic === "dish" && previous.lastItemId && isFollowUp(q)) {
            const previousItem = findItemById(previous.lastItemId, items);
            if (previousItem && ingredientRulesMatch(q).length && includesAny(q, ["contains", "contain", "has", "have", "with", "without", "入って", "含ま", "ありますか"])) {
                const rules = ingredientRulesMatch(q);
                const matchedRules = rules.filter(rule => rule.search.some(term => includesAny(ingredientSearchText(previousItem), [term])));
                const names = rules.map(rule => language() === "ja"
                    ? (rule.terms.find(term => /[ぁ-んァ-ン一-龯]/.test(term)) || rule.terms[0])
                    : rule.terms[0]).join(language() === "ja" ? "・" : " and ");
                return response(lang === "ja"
                    ? `${previousItem.localizedName}のメニュー説明${matchedRules.length ? "には" : "には"}${matchedRules.length ? `${names}の記載があります` : `${names}の記載はありません`}。ただし、説明は完全な原材料・アレルゲン表ではなく、交差接触も確認できません。`
                    : `${matchedRules.length ? "The listed description for" : "The listed description for"} ${previousItem.name} ${matchedRules.length ? `mentions ${names}` : `does not mention ${names}`}. The description is not a complete ingredient or allergen declaration, and cross-contact information is not provided.`, menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["calories", "calorie", "nutrition", "nutritional", "protein", "carbs", "fat", "栄養", "カロリー", "タンパク質", "たんぱく質"])) {
                return response(lang === "ja"
                    ? `${previousItem.localizedName}について、Webサイトにはカロリーや栄養成分の数値が掲載されていません。メニュー説明に記載された内容のみ案内できます。`
                    : `The website does not publish calorie counts or nutrition values for ${previousItem.name}. I can only share the description and details shown on the menu.`, menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["is it available", "in stock", "sold out", "available today", "still available", "在庫", "売り切れ", "今日ありますか", "販売していますか"])) {
                return response(lang === "ja"
                    ? "リアルタイムの在庫や売り切れ状況を確認する機能はありません。表示中のメニュー情報はデモ用で、実際の販売状況を示すものではありません。"
                    : "I cannot check live stock or sold-out status. The menu is demonstration content and does not reflect real-time restaurant availability.", menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["too expensive", "a cheaper one", "cheaper alternative", "something cheaper", "less expensive", "similar", "something similar", "another like this", "like this one", "似た料理", "似ている", "もっと安い", "安いもの", "別の料理"])) {
                const sameCategory = items.filter(item => item.category === previousItem.category && item.id !== previousItem.id);
                const cheaper = includesAny(q, ["too expensive", "cheaper", "less expensive", "安い"]);
                const alternatives = sameCategory.filter(item => !cheaper || item.price < previousItem.price)
                    .sort((a, b) => Math.abs(a.price - previousItem.price) - Math.abs(b.price - previousItem.price));
                if (!alternatives.length) {
                    return response(lang === "ja"
                        ? "同じカテゴリーに、これより安い候補は見つかりませんでした。別のカテゴリーや予算で探してみましょう。"
                        : "I couldn't find a lower-priced alternative in the same category. We can try another category or a different budget.", menuAction(lang), previous, "menu");
                }
                return response(lang === "ja"
                    ? `${previousItem.localizedName}と同じカテゴリーから、近い価格帯の候補をご紹介します。\n${formatItemList(alternatives, lang, 5)}`
                    : `Here are a few alternatives from the same category as ${previousItem.name}, ordered by how close their prices are.\n${formatItemList(alternatives, lang, 5)}`, menuAction(lang), menuContext(alternatives, "menu-results"), "menu");
            }
            if (previousItem && includesAny(q, ["is it spicy", "spicy", "hot", "辛い", "辛さ"])) {
                return response(lang === "ja"
                    ? `${previousItem.localizedName}の辛さについて、メニュー説明には記載がありません。辛さの程度は確認できません。`
                    : `The menu description for ${previousItem.name} does not specify a spice level, so I cannot confirm how spicy it is.`, menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["what is in", "what's in", "ingredients", "made of", "contains", "details", "tell me more", "それは何", "何が入", "材料", "食材", "詳しく"])) {
                return response(itemSummary(previousItem, lang), menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["price", "how much", "cost", "いくら", "値段", "価格"])) {
                return response(lang === "ja"
                    ? `${previousItem.localizedName}の価格は${formatMoney(previousItem.price)}です。`
                    : `${previousItem.name} is listed at ${formatMoney(previousItem.price)}.`, menuAction(lang), previous, "menu");
            }
            if (previousItem && includesAny(q, ["add to cart", "add it", "put it in", "cart", "カート", "追加"])) {
                return response(lang === "ja"
                    ? `${previousItem.localizedName}をカートに追加するには、メニューページで料理を開き、「カートに追加」を選んでください。チャットからカートを変更することはできません。`
                    : `To add ${previousItem.name}, open it on the Menu page and select Add to Cart. I can explain the steps, but I cannot change the cart directly from chat.`, menuAction(lang), previous, "menu");
            }
        }

        if (includesAny(q, ["calories", "calorie count", "nutrition facts", "nutritional information", "protein", "carbs", "macros", "栄養成分", "カロリー", "タンパク質", "炭水化物"])) {
            return response(lang === "ja"
                ? "メニューページにはカロリー、たんぱく質、炭水化物、脂質などの栄養成分表は掲載されていません。料理の説明や価格は確認できますが、栄養価を推測して案内することはできません。"
                : "The menu does not publish nutrition facts such as calories, protein, carbohydrates or fat. I can show the listed dish descriptions and prices, but I shouldn't guess nutritional values.", menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["in stock", "sold out", "available right now", "available today", "currently available", "live availability", "在庫", "売り切れ", "今ありますか", "今日ありますか"])) {
            return response(lang === "ja"
                ? "リアルタイムの在庫や売り切れ状況は確認できません。メニューはデモ用データで、実際の販売状況を示していません。"
                : "I cannot check live stock or sold-out status. The menu is demonstration data and does not show a restaurant's real-time availability.", menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["payment", "pay", "credit card", "cash", "cashless", "paypay", "支払い", "決済", "クレジットカード", "現金", "電子マネー"])) {
            return response(lang === "ja"
                ? "このデモサイトには決済機能がありません。クレジットカード情報や現金の支払いは受け付けず、料金の請求もありません。ご注文ページで注文内容を確認するところまでを体験できます。"
                : "This demo has no payment feature. It does not accept card details or cash, and it does not charge anything. You can try the order flow up to reviewing and confirming the demo order.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["customize", "customise", "substitute", "swap ingredients", "remove an ingredient", "extra sauce", "make it spicy", "portion size", "large size", "small size", "extra toppings", "カスタマイズ", "具材変更", "抜いて", "大盛り", "サイズ変更", "トッピング追加"])) {
            return response(lang === "ja"
                ? "料理の具材変更、辛さ調整、サイズ変更、追加トッピングなどに対応できるかはWebサイトに記載されていません。メニューの説明に記載された内容のみ確認できます。"
                : "The website does not specify whether dishes can be customized, ingredients substituted or removed, spice levels adjusted, or toppings and portion sizes changed. I can only confirm what is listed in each menu description.", menuAction(lang), { topic: "menu" }, "menu");
        }

        const exactItem = findExactMenuItem(query, items);
        const hasMenuFilter = ingredientRulesMatch(query).length > 0 || negatedIngredientRulesMatch(query).length > 0 || Boolean(priceFilterFromQuery(query));
        if (exactItem && !hasMenuFilter && !includesAny(q, ["similar", "other", "instead", "recommend", "cheaper", "more expensive"])) {
            return response(itemSummary(exactItem, lang), menuAction(lang), menuContext([exactItem], "dish", { lastItemId: exactItem.id }), "menu");
        }

        const cartQuestion = includesAny(q, ["add to cart", "how do i add", "how can i add", "remove from cart", "change quantity", "quantity", "cart icon", "カートに追加", "追加方法", "数量", "削除"]);
        if (!cartQuestion && includesAny(q, ["cart", "basket", "shopping bag", "my bag", "カート", "買い物かご"])) {
            return cartSummaryReply(knowledge, data, lang);
        }

        if (cartQuestion) {
            return response(lang === "ja"
                ? "メニューページまたはホームページのおすすめ料理にある「カートに追加」を押してください。ナビゲーションのカートアイコンから内容を確認し、数量の変更や商品の削除ができます。その後「ご注文へ進む」を選びます。"
                : "Use Add to Cart on a menu item or a featured dish on the Home page. Open the cart icon in the navigation to review items, change quantities or remove dishes. Then choose Proceed to Order.", [...menuAction(lang), ...orderAction(lang)], { topic: "cart" }, "order");
        }

        const category = categoryMatch(query);
        const ingredientRules = ingredientRulesMatch(query);
        const filter = filterMenuItems(query, items);
        const menuAsk = includesAny(q, ["menu", "menus", "dish", "dishes", "food", "eat", "show", "find", "list", "have any", "do you have", "what do you have", "looking for", "tell me about", "more about", "info on", "available", "with", "made with", "recommend", "suggest", "good option", "something", "料理", "メニュー", "食べ物", "食事", "見せて", "探して", "ありますか", "食材", "おすすめ"]);

        if ((category || ingredientRules.length || price) && (menuAsk || price || (category && query.length < 32) || includesAny(q, ["chicken", "beef", "shrimp", "prawn", "fish", "tomato", "egg", "cheese", "mushroom", "potato", "onion", "bacon", "sausage", "garlic", "apple", "matcha", "鶏", "牛肉", "えび", "エビ", "魚", "卵", "チーズ", "きのこ", "じゃがいも", "玉ねぎ", "にんにく", "抹茶"]))) {
            let found = filter.found;
            const isBudgetOnly = !category && !ingredientRules.length && price;
            if (includesAny(q, ["cheapest", "cheaper", "lowest", "安い", "最安", "一番安い"])) found = [...found].sort((a, b) => a.price - b.price);
            else found = [...found].sort((a, b) => a.price - b.price);
            const categoryLabel = category ? (lang === "ja" ? (CATEGORY_COPY.ja[category.category] || category.category) : category.category) : "";
            const ingredientNames = filter.ingredientRules.map(rule => lang === "ja"
                ? (rule.terms.find(term => /[ぁ-んァ-ン一-龯]/.test(term)) || rule.terms[0])
                : rule.terms[0]);
            const excludedNames = filter.negativeRules.map(rule => lang === "ja"
                ? `${rule.terms.find(term => /[ぁ-んァ-ン一-龯]/.test(term)) || rule.terms[0]}抜き`
                : rule.terms[0]);
            const labelParts = [categoryLabel, ...ingredientNames, ...excludedNames, priceFilterText(price, lang)].filter(Boolean);
            if (!found.length) {
                return response(lang === "ja"
                    ? `条件に合う料理は見つかりませんでした。カテゴリーや予算を変えて試してください。`
                    : `I couldn't find dishes matching ${labelParts.join(" · ") || "those filters"}. Try another category or budget.`, menuAction(lang), { topic: "menu-results", candidateIds: [], offset: 5 }, "menu");
            }
            const heading = lang === "ja"
                ? `条件に合うメニューはこちらです。${labelParts.length ? `\n条件：${labelParts.join("・")}` : ""}`
                : `Here are some menu options${categoryLabel ? ` from ${categoryLabel}` : ""}${ingredientNames.length ? ` with ${ingredientNames.join(" and ")}` : ""}${excludedNames.length ? ` without ${excludedNames.join(" and ")}` : ""}${price ? ` priced ${priceFilterText(price, lang)}` : ""}:`;
            const detail = lang === "ja"
                ? `\n\n料理名と価格はメニューデータから取得しています。説明や写真はメニューページで確認できます。${filter.negativeRules.length ? "なお、食材の記載をもとに候補を除外しただけで、完全な原材料・アレルゲン情報を保証するものではありません。" : ""}`
                : `\n\nNames and prices come from the menu data. Open the Menu page for photos and full descriptions.${filter.negativeRules.length ? " This only excludes items whose listed descriptions mention that ingredient; it is not an allergen or ingredient-safety guarantee." : ""}`;
            return response(`${heading}\n${formatItemList(found, lang, 5)}${found.length > 5 ? (lang === "ja" ? "\nほかにも候補があります。「もっと見せて」と聞いてください。" : "\nThere are more matches. Ask me to show more.") : ""}${detail}`,
                menuAction(lang), menuContext(found, "menu-results", { category: category?.category || null, filters: labelParts }), "menu");
        }

        if (includesAny(q, ["recommend", "recommendation", "recommendations", "suggest", "suggestion", "suggestions", "signature", "royal selection", "popular", "most popular", "bestseller", "best seller", "best sellers", "special", "specials", "specialty", "specialties", "favourite", "favorite", "best dish", "what should i", "what's good", "what is good", "what do you like", "おすすめ", "おすすめ料理", "何がおいしい", "人気", "迷って", "選べない", "何を食べよう"])) {
            const picks = items.filter(item => item.royalSelection).sort((a, b) => b.price - a.price).slice(0, 5);
            const intro = lang === "ja"
                ? "まずはWebサイトで特集しているROYAL SELECTIONからご紹介します。人気ランキングや販売数ではなく、サイト上のおすすめ枠です。"
                : "A good place to start is the ROYAL SELECTION. These are the dishes featured by the website; I don't have sales figures or a popularity ranking.";
            return response(`${intro}\n${formatRecommendationList(picks, lang)}\n\n${lang === "ja" ? "予算や食べたい食材を教えていただければ、さらに絞り込めます。" : "Tell me your budget or a flavour/ingredient preference and I can narrow the list down."}`,
                menuAction(lang), menuContext(picks, "menu-results", { filters: ["Royal Selection"] }), "menu");
        }

        if (includesAny(q, ["price range", "range of prices", "how expensive", "average price", "average cost", "menu prices", "price level", "価格帯", "平均価格", "値段の範囲", "どのくらいの値段"])) {
            const sorted = [...items].sort((a, b) => a.price - b.price);
            const minItem = sorted[0];
            const maxItem = sorted[sorted.length - 1];
            const average = Math.round(items.reduce((sum, item) => sum + item.price, 0) / Math.max(items.length, 1));
            return response(lang === "ja"
                ? `現在のメニューデータでは、価格は${formatMoney(minItem.price)}～${formatMoney(maxItem.price)}の範囲です。全${items.length}品の単純平均は約${formatMoney(average)}です。平均は料理カテゴリーや量の違いを考慮しない参考計算です。`
                : `Across the current ${items.length}-item menu, listed prices range from ${formatMoney(minItem.price)} (${minItem.name}) to ${formatMoney(maxItem.price)} (${maxItem.name}). The simple average listed price is about ${formatMoney(average)}. That average does not account for differences between categories or portion sizes.`, menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["cheapest", "lowest price", "least expensive", "cheap", "inexpensive", "budget friendly", "affordable", "安い", "安め", "低価格", "お手頃", "一番安い", "最安値"])) {
            const found = [...items].sort((a, b) => a.price - b.price).slice(0, 8);
            return response(lang === "ja"
                ? `価格の低いメニューはこちらです。\n${formatItemList(found, lang, 8)}\n\n価格はメニューデータに掲載された金額です。`
                : `Here are some of the lowest-priced menu items.\n${formatItemList(found, lang, 8)}\n\nThese are the listed menu prices.`, menuAction(lang), menuContext(found, "menu-results"), "menu");
        }

        if (includesAny(q, ["most expensive", "highest price", "priciest", "expensive", "高い", "一番高い", "最高額"])) {
            const found = [...items].sort((a, b) => b.price - a.price).slice(0, 8);
            return response(lang === "ja"
                ? `価格の高いメニューはこちらです。\n${formatItemList(found, lang, 8)}`
                : `Here are some of the highest-priced menu items.\n${formatItemList(found, lang, 8)}`, menuAction(lang), menuContext(found, "menu-results"), "menu");
        }

        if (includesAny(q, ["how many items", "number of dishes", "how big is the menu", "menu size", "何品", "何種類", "メニュー数"])) {
            const categories = [...new Set(items.map(item => item.category))];
            return response(lang === "ja"
                ? `現在のメニューデータには${items.length}品、${categories.length}つのカテゴリーがあります。別枠のROYAL SELECTIONには${items.filter(item => item.royalSelection).length}品が掲載されています。`
                : `The current menu data contains ${items.length} items across ${categories.length} categories. The separate ROYAL SELECTION feature contains ${items.filter(item => item.royalSelection).length} dishes.`, menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["category", "categories", "menu sections", "genres", "ジャンル", "カテゴリー", "カテゴリ", "種類", "メニューの種類"])) {
            const categories = [...new Set(items.map(item => item.category))];
            const list = categories.map(value => lang === "ja" ? (CATEGORY_COPY.ja[value] || value) : value).join("\n• ");
            return response(lang === "ja"
                ? `メニューは${categories.length}つのカテゴリーに分かれています。\n• ${list}\n\nROYAL SELECTIONは特集メニューをまとめた別のフィルターです。`
                : `The menu is divided into ${categories.length} categories:\n• ${list}\n\nRoyal Selection is a separate filter for featured dishes.`, menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["menu", "menus", "dish", "dishes", "food", "eat", "メニュー", "料理", "食べ物", "食事"])) {
            const categories = [...new Set(items.map(item => item.category))];
            return response(lang === "ja"
                ? `メニューには${items.length}品、${categories.length}つのカテゴリーがあります。オムライス、ハンバーグ、ステーキ、パスタ、カレー、シチュー、シーフード、サラダ、パン、デザート、ドリンクなどです。料理名、食材、カテゴリー、予算を伝えていただければ候補を探します。`
                : `The menu contains ${items.length} items across ${categories.length} categories: omurice, hamburg steak, steak, pasta, curry, stews, seafood, salads, bread, desserts and drinks. Give me a dish name, ingredient, category or budget and I can search for matches.`, menuAction(lang), { topic: "menu" }, "menu");
        }

        if (includesAny(q, ["breakfast", "brunch", "morning menu", "breakfast hours", "do you serve breakfast", "朝食", "モーニング", "ブランチ", "朝ごはん"])) {
            return response(lang === "ja"
                ? "Webサイトに掲載されている通常の営業時間はランチ11:00～15:00、ディナー17:00～21:00です。朝食やブランチのメニュー・営業時間については記載がありません。"
                : "The website lists Lunch 11:00–15:00 and Dinner 17:00–21:00. It does not specify a breakfast or brunch menu or morning service hours, so I cannot confirm whether those are offered.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["what days are you open", "which days are you open", "what days do you open", "days of operation", "weekly opening days", "are you open every day", "open every day", "closed on which day", "休業日", "定休日", "何曜日", "毎日営業", "営業日はいつ"])) {
            return response(lang === "ja"
                ? "Webサイトには定休日や曜日ごとの営業日程は掲載されていません。掲載されている営業時間はランチ11:00～15:00、ディナー17:00～21:00です。祝日や特別営業日の変更を確認する機能もありません。"
                : "The website does not publish regular closing days or a weekly operating schedule, so I cannot confirm whether it is open every day. It lists Lunch 11:00–15:00 and Dinner 17:00–21:00, with possible holiday or special-day changes.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["ordering hours", "online ordering hours", "delivery hours", "pickup hours", "what hours can i order", "when can i order", "order opening hours", "注文可能時間", "注文受付時間", "デリバリーの営業時間", "注文は何時まで"])) {
            return response(lang === "ja"
                ? "Webサイトにはオンライン注文、モバイル注文、デリバリー専用の受付時間は掲載されていません。店舗の通常営業時間はランチ11:00～15:00、ディナー17:00～21:00です。ただし注文機能自体はデモで、実際の注文は受け付けていません。"
                : "The website does not publish separate hours for online, mobile, delivery or pickup orders. The listed restaurant hours are Lunch 11:00–15:00 and Dinner 17:00–21:00. The order flow itself is a demo and does not accept real orders.", [...aboutActions(lang, "hours"), ...orderAction(lang)], { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["last order", "last call", "closing time order", "ラストオーダー", "lo time"])) {
            return response(lang === "ja"
                ? "ラストオーダーは各営業時間の終了30分前です。ランチは14:30、ディナーは20:30です。"
                : "Last order is 30 minutes before each service period ends: 14:30 for lunch and 20:30 for dinner.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["lunch hours", "lunch time", "when is lunch", "ランチの時間", "ランチは何時", "昼の営業時間"])) {
            return response(hoursAnswer(data, lang, "lunch"), aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["dinner hours", "dinner time", "when is dinner", "ディナーの時間", "ディナーは何時", "夜の営業時間"])) {
            return response(hoursAnswer(data, lang, "dinner"), aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["opening hours", "business hours", "what time do you open", "what time do you close", "what time are you open", "when do you open", "when are you open", "when do you close", "open today", "open now", "are you open", "close today", "hours", "営業", "営業時間", "何時から", "何時まで", "何時に開く", "何時に閉まる"])) {
            return response(hoursAnswer(data, lang), aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["holiday hours", "public holiday", "holidays", "weekend", "weekends", "saturday", "sunday", "weekday", "weekdays", "祝日", "休日", "土日", "週末", "平日", "土曜日", "日曜日"])) {
            return response(lang === "ja"
                ? "Webサイトには祝日や特別な営業日は営業時間が変更される場合があると記載されていますが、最新の休日営業日程は掲載されていません。通常の掲載時間はランチ11:00～15:00、ディナー17:00～21:00です。"
                : "The website says hours may change on holidays or special occasions, but it does not publish a separate holiday calendar or weekday/weekend schedule. The usual listed hours are Lunch 11:00–15:00 and Dinner 17:00–21:00.", aboutActions(lang, "hours"), { topic: "hours" }, "hours");
        }

        if (includesAny(q, ["what pages", "website pages", "what can i do on this website", "what sections", "site features", "サイトのページ", "どんなページ", "何ができるサイト", "サイトの機能"])) {
            return response(lang === "ja"
                ? `Webサイトには5つの主なページがあります。\n• Home：特集料理、注文方法、FAQ\n• Menu：カテゴリー、料理の説明、価格、カート追加\n• Order：デリバリー・テイクアウト・店内飲食のデモ注文と注文履歴\n• Reservation：予約入力、確認、保存した予約の管理\n• About：洋食のコンセプト、雰囲気、所在地、営業時間、連絡先\n\n各機能は卒業制作のデモです。`
                : `The website has five main pages:\n• Home: featured dishes, ordering choices and FAQs\n• Menu: categories, dish details, prices and Add to Cart\n• Order: demo delivery/pickup/eat-in flow and order history\n• Reservation: booking form, review and saved reservation management\n• About: yoshoku concept, atmosphere, location, hours and contact details\n\nThe interactive order and reservation features are demonstrations.`, menuAction(lang), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["tell me about royal diner", "about the restaurant", "about your restaurant", "restaurant information", "restaurant info", "your story", "the story", "royal diner about", "royal dinerとは", "お店について", "店舗について", "レストランについて", "お店の紹介", "ストーリー"])) {
            return response(lang === "ja"
                ? "ROYAL DINERは、日本の洋食をテーマにした架空のダイナーです。オムライスやハンバーグなど、親しみやすい料理を中心に、温かみのある色合いと落ち着いた座席でゆっくり食事を楽しめるコンセプトとして紹介しています。店舗情報、営業時間、連絡先はAboutページでも確認できます。"
                : "ROYAL DINER is a fictional diner centred on Japanese yoshoku. It brings together familiar dishes such as omurice and hamburg steak in a relaxed setting with warm colours and comfortable seating. The About page contains the restaurant concept, location, hours and contact details.", aboutActions(lang, "story"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["what is yoshoku", "explain yoshoku", "meaning of yoshoku", "洋食とは", "洋食って何", "洋食の意味"])) {
            return response(lang === "ja"
                ? "洋食（ようしょく）は、西洋料理を日本の食文化や好みに合わせて発展させた料理のジャンルです。ROYAL DINERでは、オムライス、ハンバーグ、カレー、パスタ、グラタンなど、親しみやすい洋食メニューを中心に紹介しています。"
                : "Yoshoku is a style of Japanese cooking inspired by Western dishes and adapted to Japanese tastes. Common examples include omurice, hamburg steak, curry, pasta and gratin. Those familiar comfort dishes form the theme of ROYAL DINER.", aboutActions(lang, "story"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["come alone", "eat alone", "solo dining", "family friendly", "with my family", "with friends", "group meal", "ひとり", "一人", "家族", "友達と", "友人と", "一緒に食事"])) {
            return response(lang === "ja"
                ? "Aboutページでは、ひとりでの食事、友人との食事、家族での集まりなど、日常のさまざまな場面に合う、温かく落ち着いたダイナーのコンセプトとして紹介しています。実際の座席数や設備についての詳細は掲載されていません。"
                : "The About page presents the diner as a relaxed place for everyday meals, including solo visits, meals with friends and family gatherings. The website does not specify seating capacity or detailed facilities.", aboutActions(lang, "story"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["website on my phone", "use on my phone", "mobile website", "phone browser", "works on mobile", "mobile friendly", "スマホで使", "スマートフォンで使", "携帯で見"])) {
            return response(lang === "ja"
                ? "専用アプリではなくWebサイトを利用します。スマートフォンのブラウザーでROYAL DINERを開き、メニュー閲覧、カート、注文フォーム、予約フォームを操作できます。注文と予約はデモで、実際の店舗には送信されません。"
                : "You use the website rather than a separate app. Open ROYAL DINER in your phone's browser to browse the menu, use the cart, and try the order and reservation forms. Those transactions are demonstrations and are not sent to a real restaurant.", menuAction(lang), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["language", "languages", "english", "japanese", "change language", "switch language", "in japanese", "in english", "言語", "日本語", "英語", "言語を変更"])) {
            return response(lang === "ja"
                ? "Webサイトは日本語と英語に対応しています。ナビゲーションの言語メニューから切り替えられます。チャットも選択中のサイト言語に合わせて表示します。"
                : "The website supports English and Japanese. Use the language selector in the navigation to switch languages; the chatbot follows the site's currently selected language.", aboutActions(lang, "access"), { topic: "general" }, "general");
        }

        if (includesAny(q, ["do i need an account", "need to sign up", "create an account", "login", "log in", "sign in", "register an account", "会員登録", "ログイン", "アカウント", "登録が必要"])) {
            return response(lang === "ja"
                ? "Webサイトには会員登録やログインの手順はありません。カート、注文履歴、予約履歴などのデモデータは利用中のブラウザー内に保存されます。別の端末やブラウザーとは共有されません。"
                : "The website does not have an account sign-up or login flow. Demo cart, order and reservation records are stored in the browser you are using; they are not shared across other devices or browsers.", aboutActions(lang, "access"), { topic: "demo" }, "general");
        }

        if (includesAny(q, ["where is my delivery", "where is my order", "track my order", "track my delivery", "track delivery", "delivery tracking", "delivery status", "order progress", "配達状況", "注文状況", "追跡", "今どこ"])) {
            return response(lang === "ja"
                ? "このデモにはリアルタイムの配達追跡や店舗からのステータス更新はありません。My Ordersでは、このブラウザーに保存されたデモ注文の記録と表示中のステータスを確認できます。"
                : "This demo has no live delivery tracking or restaurant status updates. My Orders can show the demo order record and displayed status saved in this browser, but it cannot tell you where a real driver is.", orderAction(lang, "orders"), { topic: "order" }, "order");
        }

        if (includesAny(q, ["where do you deliver", "delivery area", "delivery distance", "outside tokyo", "outside the area", "deliver outside", "配達エリア", "配達範囲", "どこまで配達"])) {
            return response(lang === "ja"
                ? "配達エリアや対象地域はWebサイトに記載されていません。デリバリーはデモ機能で、実際の配達は行われません。"
                : "The website does not specify a delivery area or delivery distance, so I cannot confirm whether a particular address is covered. Delivery is a demo option only; no real delivery is provided.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["where are you", "where is royal diner", "where is the restaurant", "location", "address", "find you", "located", "access", "map", "どこ", "場所", "所在地", "住所", "アクセス", "地図"])) {
            return response(lang === "ja"
                ? "Webサイトに掲載されている所在地は東京都（日本）です。ただし、番地や建物名を含む住所や地図リンクは掲載されていません。ROYAL DINERは架空のデモレストランです。"
                : "The website lists the location as Tokyo, Japan, but it does not provide a street address, building name or map link. ROYAL DINER is a fictional demo restaurant.", aboutActions(lang, "access"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["phone", "telephone", "email", "contact", "call", "問い合わせ", "連絡先", "電話", "メール", "連絡"])) {
            return response(lang === "ja"
                ? `Webサイトに掲載されているデモ用連絡先はこちらです。\n電話：${data.contact.phone}\nメール：${data.contact.email}\n\nいずれも架空の情報で、実際の店舗窓口ではありません。`
                : `The website displays these demo contact details:\nPhone: ${data.contact.phone}\nEmail: ${data.contact.email}\n\nThey are fictional details, not working contact channels for a real restaurant.`, aboutActions(lang, "access"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["what kind of restaurant", "what type of restaurant", "what cuisine", "what is yoshoku", "yoshoku", "japanese western", "concept", "restaurant concept", "洋食", "どんなレストラン", "どんな料理", "コンセプト", "ヨウショク"])) {
            return response(lang === "ja"
                ? "ROYAL DINERは、日本の食文化に合わせて発展した西洋風料理「洋食」をテーマにした架空のダイナーです。オムライス、ハンバーグ、グラタン、カレー、パスタ、シチューなど、親しみやすい料理を紹介しています。"
                : "ROYAL DINER is a fictional diner built around yoshoku: Western-inspired food adapted to Japanese tastes. The menu features familiar comfort dishes such as omurice, hamburg steak, gratin, curry, pasta and stew.", menuAction(lang), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["atmosphere", "ambience", "vibe", "interior", "seating", "comfortable", "what is it like", "雰囲気", "店内", "内装", "座席の雰囲気"])) {
            return response(lang === "ja"
                ? "Aboutページでは、温かみのある色合い、落ち着ける座席、ゆっくり過ごせる居心地のよい雰囲気として紹介しています。ひとりでの食事、友人との食事、家族での集まりなどを想定したダイナーコンセプトです。"
                : "The About page describes a relaxed diner atmosphere with warm colours, comfortable seating and room to enjoy an unhurried meal. The concept is presented for solo visits, meals with friends and family gatherings.", aboutActions(lang, "story"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["is tax included", "does that include tax", "tax included", "service charge", "service fee", "tip included", "gratuity", "消費税", "税込", "税別", "サービス料", "チップ"])) {
            return response(lang === "ja"
                ? "表示価格の税金の扱いやサービス料について、Webサイトには説明がありません。デモ注文では支払い自体が発生しません。"
                : "The website does not explain the tax treatment of displayed prices or whether a real service charge would apply. The demo order itself does not collect any payment.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["parking", "car park", "wifi", "wi-fi", "wireless internet", "wheelchair", "accessible", "accessibility", "smoking", "smoking area", "pets", "pet friendly", "kids menu", "children's menu", "high chair", "restroom", "toilet", "駐車場", "wifi", "車いす", "バリアフリー", "喫煙", "ペット", "子供メニュー", "キッズメニュー", "トイレ"])) {
            return response(lang === "ja"
                ? "その設備やサービスについて、Webサイトには情報が掲載されていません。ROYAL DINERは架空のデモレストランのため、実際の設備や対応状況を確認することはできません。"
                : "The website does not provide information about that facility or service. ROYAL DINER is a fictional demo restaurant, so I cannot verify real-world facilities or accessibility arrangements.", aboutActions(lang, "story"), { topic: "restaurant" }, "restaurant");
        }

        if (includesAny(q, ["how long does delivery take", "delivery time", "when will it arrive", "estimated delivery", "delivery eta", "minimum order", "minimum spend", "minimum purchase", "配達時間", "何分で届く", "何時に届く", "最低注文金額"])) {
            return response(lang === "ja"
                ? "実際の配達時間や到着予定時刻、最低注文金額はWebサイトに掲載されていません。注文・配達機能はデモで、実際の配達は行われません。"
                : "The website does not publish real delivery times, an arrival estimate or a minimum order amount. The order and delivery features are demonstrations; no actual delivery takes place.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["alcohol", "beer", "wine", "whisky", "whiskey", "お酒", "アルコール", "ビール", "ワイン", "ウイスキー"])) {
            const drinks = items.filter(item => /beer|wine|whisk/i.test(`${item.name} ${item.details}`));
            return response(lang === "ja"
                ? `ドリンクカテゴリーには、次のアルコール飲料がメニュー項目として掲載されています。\n${formatItemList(drinks, lang, 10)}\n価格と内容はデモ用メニューデータです。`
                : `The Drinks category lists these alcoholic beverages:\n${formatItemList(drinks, lang, 10)}\nThese names and prices are demonstration menu data.`, menuAction(lang), menuContext(drinks, "menu-results"), "menu");
        }

        if (includesAny(q, ["delivery fee", "delivery charge", "shipping fee", "how much is delivery", "配送料", "配達料", "デリバリー料金", "配達料金"])) {
            return response(lang === "ja"
                ? `デリバリーを選択し、カートに商品が入っている場合、デモの注文画面で${formatMoney(data.order.deliveryFee)}の配送料が加算されます。配達エリアや実際の配達時間は掲載されていません。`
                : `When Delivery is selected and the cart contains items, the demo adds a ${formatMoney(data.order.deliveryFee)} delivery fee. The website does not specify a delivery area or real delivery times.`, orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["do you have dine in", "can i eat there", "can i dine in", "eat at the restaurant", "eat in", "dine in", "店内飲食", "店内で食べ", "イートイン"])) {
            return response(lang === "ja"
                ? `ご注文ページでは「店内飲食」を選択できます。テーブル番号は任意入力です。ただし、このサイトはデモのため、実際の席や食事は提供されません。席を確保する機能は予約ページのデモ予約です。`
                : "The Order page includes an Eat-in option, with an optional table number. However, the site is a demo and does not provide an actual dining experience or reserve a real seat. The Reservation page also has a separate simulated booking flow.", [...orderAction(lang), ...reservationAction(lang)], { topic: "order" }, "order");
        }

        if (includesAny(q, ["delivery area", "where do you deliver", "deliver to", "delivery distance", "outside tokyo", "outside the area", "deliver outside", "配達エリア", "配達範囲", "どこまで配達"])) {
            return response(lang === "ja"
                ? "配達エリアや対象地域はWebサイトに記載されていません。デリバリーはデモ機能で、実際の配達は行われません。"
                : "The website does not specify a delivery area or delivery distance. Delivery is a demo option only; no real delivery is provided.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["schedule an order", "scheduled order", "order later", "schedule that", "schedule it", "can i schedule that", "can i schedule it", "can i schedule", "choose a time", "pick a time", "set a time", "requested time", "as soon as possible", "schedule pickup", "schedule delivery", "can i do it later", "時間指定", "注文時間", "後で注文", "予約注文", "受け取り時間", "日時を指定"])) {
            return response(lang === "ja"
                ? "注文フォームでは「できるだけ早く」または「日時を指定」を選べます。日時指定では、現在時刻から15分以上先の日時を入力する必要があります。これはデモの時間入力ルールで、実際の調理・配達時間を保証するものではありません。"
                : "The order form lets you choose As soon as possible or Schedule. A scheduled date and time must be at least 15 minutes in the future. This is a validation rule in the demo form, not a promise about real preparation or delivery times.", orderAction(lang), { topic: "order" }, "order");
        }

        if (includesAny(q, ["order history", "my orders", "previous order", "past order", "order qr", "order number", "注文履歴", "注文内容", "過去の注文", "注文番号", "注文qr"])) {
            return response(lang === "ja"
                ? "ご注文ページの「My Orders」から、このブラウザーに保存された注文履歴を確認できます。注文の詳細を開いたり、注文番号のQRコードを表示したりできます。QRコードに含まれるのは注文参照番号のみです。デモ注文は実際には送信されません。"
                : "Open My Orders on the Order page to review demo orders saved in this browser. You can open each order's details and QR code. An order can be cancelled while its status is still Order placed (received). The QR code contains only the order reference. There is no live delivery tracking, and demo orders are not sent to a restaurant.", orderAction(lang, "orders"), { topic: "order" }, "order");
        }

        if (includesAny(q, ["track my order", "track my delivery", "track delivery", "can you track", "where is my delivery", "delivery tracking", "delivery status", "live order status", "order progress", "配達状況", "注文状況", "追跡", "今どこ"])) {
            return response(lang === "ja"
                ? "このデモにはリアルタイムの配達追跡や店舗からのステータス更新はありません。注文ページのMy Ordersでは、ブラウザーに保存された注文記録と表示中のステータスを確認できます。"
                : "This demo does not provide live delivery tracking or status updates from a restaurant. My Orders shows the order records and status labels saved in this browser; it is not a real-time tracking service.", orderAction(lang, "orders"), { topic: "order" }, "order");
        }

        if (includesAny(q, ["can i change my order", "edit my order", "modify my order", "change an order", "cancel my order", "cancel order", "注文を変更", "注文内容を変更", "注文キャンセル", "注文をキャンセル"])) {
            return response(lang === "ja"
                ? "注文確定後に内容を編集する機能はありません。ステータスが「Order placed」の注文はMy Ordersからキャンセルできます。キャンセル以外の変更については、デモ画面では対応していません。"
                : "The demo does not provide an edit function for a placed order. You can cancel an order from My Orders while its status is still Order placed (received). Other changes to an order are not supported in the demo.", orderAction(lang, "orders"), { topic: "order" }, "order");
        }

        if (includesAny(q, ["how many orders", "number of orders", "orders saved", "how many reservations", "bookings saved", "予約は何件", "注文は何件", "保存された予約", "保存された注文"])) {
            const counts = knowledge?.getLocalRecordCounts?.() || { orders: 0, reservations: 0 };
            return response(lang === "ja"
                ? `このブラウザーには、注文データが${counts.orders}件、予約データが${counts.reservations}件保存されています。個人情報はこの回答には表示しません。注文ページと予約ページから詳細を確認できます。`
                : `This browser currently has ${counts.orders} saved order record(s) and ${counts.reservations} saved reservation record(s). I won't display personal details here. Open the Order and Reservation pages to review them.`, [...orderAction(lang, "orders"), ...reservationAction(lang, "reservations")], { topic: "general" }, "general");
        }

        if (includesAny(q, ["order", "orders", "ordering", "delivery", "pickup", "pick up", "takeaway", "take away", "eat-in", "eat in", "place an order", "how can i order", "デリバリー", "配達", "テイクアウト", "持ち帰り", "店内飲食", "店内", "注文", "注文方法"])) {
            return response(lang === "ja"
                ? `ご注文の流れはこちらです。\n1. メニューから料理を選び、カートに追加します。\n2. カートを開き「ご注文へ進む」を選びます。\n3. デリバリー（配送料${formatMoney(data.order.deliveryFee)}）、テイクアウト、店内飲食から選びます。\n4. 氏名と電話番号を入力します。メールアドレスは任意です。デリバリーでは住所が必須、郵便番号は任意です。店内飲食ではテーブル番号を任意で入力できます。\n5. できるだけ早く、または日時指定を選び、内容を確認します。\n\nこのサイトはデモのため、注文は店舗に送信されず、配達・受け取り・決済は行われません。`
                : `Here's how the demo order flow works:\n1. Choose dishes from the Menu page and add them to your cart.\n2. Open the cart and select Proceed to Order.\n3. Choose Delivery (a ${formatMoney(data.order.deliveryFee)} fee), Pickup or Eat-in.\n4. Enter your full name and telephone number. Email is optional. Delivery requires an address; the postal code is optional. For Eat-in, a table number is optional.\n5. Choose As soon as possible or Schedule, then review the details.\n\nThis is a demo: the order is not sent to a restaurant, and no delivery, collection or payment takes place.`, [...menuAction(lang), ...orderAction(lang)], { topic: "order" }, "order");
        }

        if (includesAny(q, ["reservation qr", "reservation number", "booking reference", "my reservations", "reservation history", "edit reservation", "change reservation", "cancel reservation", "cancel my booking", "予約履歴", "予約番号", "予約qr", "予約変更", "予約キャンセル", "予約を変更", "予約をキャンセル"])) {
            return response(lang === "ja"
                ? "ご予約ページの「My Reservations」から、このブラウザーに保存された予約を確認できます。今後の予約は編集・キャンセルでき、過去の予約も確認できます。予約QRコードには参照番号のみが含まれます。すべてデモデータで、実際の席は確保されません。"
                : "Open My Reservations on the Reservation page to review demo bookings saved in this browser. Upcoming entries can be edited or cancelled, and past reservations can also be reviewed. A reservation QR code contains only the reference number. No real table is booked.", reservationAction(lang, "reservations"), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["seating preference", "window seat", "quiet area", "booth", "special request", "occasion", "birthday", "anniversary", "family gathering", "business meal", "座席", "窓側", "静かな席", "ボックス席", "記念日", "誕生日", "特別な要望", "希望"])) {
            return response(lang === "ja"
                ? `予約フォームでは座席の希望として「指定なし」「窓側」「静かなエリア」「ボックス席」を選べます。誕生日、記念日、家族の集まり、ビジネス利用などの目的も選択でき、特別な要望を入力する欄もあります。いずれも任意で、座席の希望は空き状況によって対応できない場合があります。予約自体もデモです。`
                : `The reservation form offers No preference, Window seat, Quiet area and Booth seating. You can also select an occasion such as a Birthday, Anniversary, Family gathering, Business meal or Other celebration, and add optional notes. These are requests only; seating preferences are subject to availability. The booking itself is a demo.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        const requestedPartySize = extractPartySize(q);
        if (requestedPartySize !== null || includesAny(q, ["large group", "large party", "more than 6", "group booking", "大人数", "団体"])) {
            if (requestedPartySize !== null) {
                return response(reservationPartyAnswer(requestedPartySize, data, lang), reservationAction(lang), { topic: "reservation", partySize: requestedPartySize }, "reservation");
            }
            return response(lang === "ja"
                ? `予約フォームでは${data.reservation.minimumGuests}～${data.reservation.maximumGuests}名を選べます。${data.reservation.largePartyMinimum}名以上の場合は、予約日時の少なくとも${data.reservation.largePartyNoticeHours}時間前に予約する必要があります。日付と時間を選んだあと、フォームに表示される空き状況を確認してください。空き状況はデモ内の保存データに基づくもので、実際の店舗予約ではありません。`
                : `The reservation form supports ${data.reservation.minimumGuests}–${data.reservation.maximumGuests} guests. Groups of ${data.reservation.largePartyMinimum} or more must book at least ${data.reservation.largePartyNoticeHours} hours before the selected time. Choose a date and time to see the form's simulated availability. It is based on demo data, not a real restaurant booking system.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["how many seats", "seating capacity", "capacity per slot", "how many can sit", "席数", "座席数", "定員", "何席"])) {
            return response(lang === "ja"
                ? `予約フォームのデモでは、各時間枠の上限を${data.reservation.seatsPerTimeSlotInDemo}席として計算しています。これはシミュレーション用の設定で、実際の店舗の座席数や収容人数を示すものではありません。`
                : `The reservation demo uses a capacity of ${data.reservation.seatsPerTimeSlotInDemo} seats per time slot when simulating availability. This is a form setting, not a statement of the real restaurant's seating capacity.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["walk in", "walk-in", "walk-ins", "walk ins", "walkins", "walk in policy", "walk-in policy", "without a reservation", "without booking", "do i need a reservation", "can i just show up", "turn up without booking", "予約なし", "予約せず", "直接来店", "飛び込み", "当日来店"])) {
            return response(lang === "ja"
                ? "予約なしで来店できるかどうかのルールはWebサイトに記載されていません。予約ページではデモ予約を作成できますが、実際の席の確保や店舗の受付状況を確認することはできません。"
                : "The website does not state a walk-in policy or whether guests can be seated without a reservation. The Reservation page lets you try a demo booking, but it does not secure a real table or check a restaurant's actual availability.", reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["same day reservation", "reserve for today", "book for today", "can i book today", "reservation today", "当日予約", "今日予約", "今日の予約", "本日予約"])) {
            return response(lang === "ja"
                ? `予約フォームでは今日または未来の日付を選べます。過去の時間は選択できません。${data.reservation.largePartyMinimum}名以上は少なくとも${data.reservation.largePartyNoticeHours}時間前の手続きが必要です。1～${data.reservation.largePartyMinimum - 1}名の当日予約について、別の締切は記載されていません。空き状況はブラウザー内のデモデータで計算されます。`
                : `The form allows today or a future date, but past time slots cannot be selected. Groups of ${data.reservation.largePartyMinimum} or more need at least ${data.reservation.largePartyNoticeHours} hours' notice. The website does not state a separate deadline for groups of ${data.reservation.minimumGuests}–${data.reservation.largePartyMinimum - 1}. Availability is simulated from data saved in this browser, not checked with a real restaurant.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["reservation time", "available times", "time slots", "what times can i book", "reservation hours", "what time can i book", "何時に予約", "予約時間", "予約できる時間", "予約は何時", "時間枠", "予約可能時間"])) {
            return response(lang === "ja"
                ? `予約フォームには1時間ごとの時間枠として${data.reservation.timeSlots[0]}～${data.reservation.timeSlots[data.reservation.timeSlots.length - 1]}が設定されています。日付、人数、ブラウザー内に保存されたデモ予約によって選択可否が変わります。これは実際の空席状況ではありません。なお、掲載されている通常営業時間とは別のデモ用時間枠です。`
                : `The reservation form is configured with hourly slots from ${data.reservation.timeSlots[0]} through ${data.reservation.timeSlots[data.reservation.timeSlots.length - 1]}. Which ones can be selected depends on the date, party size and demo reservations saved in this browser. This is not live availability. These demo slots are separate from the published business hours.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }

        if (includesAny(q, ["reservation", "reservations", "reserve", "book a table", "booking", "bookings", "available table", "availability", "guest", "guests", "party", "seating", "席", "予約", "予約方法", "何名", "人数", "座席", "空席"])) {
            return response(lang === "ja"
                ? `ご予約の流れはこちらです。\n1. 予約ページで人数（${data.reservation.minimumGuests}～${data.reservation.maximumGuests}名）、日付、時間を選びます。\n2. 氏名と電話番号を入力します。メールアドレス、利用目的、座席の希望、特別な要望は任意です。\n3. 内容を確認して確定します。\n\n${data.reservation.largePartyMinimum}名以上は少なくとも${data.reservation.largePartyNoticeHours}時間前の予約が必要です。座席の希望は保証されません。My Reservationsから保存した予約を確認・編集・キャンセルできます。これはデモで、実際の席は確保されません。`
                : `Here's how the demo reservation flow works:\n1. On the Reservation page, choose ${data.reservation.minimumGuests}–${data.reservation.maximumGuests} guests, a date and a time.\n2. Enter your name and telephone number. Email, occasion, seating preference and special requests are optional.\n3. Review the details and confirm.\n\nGroups of ${data.reservation.largePartyMinimum} or more need at least ${data.reservation.largePartyNoticeHours} hours' notice. Seating preferences are not guaranteed. You can review, edit or cancel saved entries under My Reservations. This is a demo; no real table is booked.`, reservationAction(lang), { topic: "reservation" }, "reservation");
        }



        if (includesAny(q, ["real", "fictional", "fake", "demo", "simulation", "actually work", "real restaurant", "is this real", "本物", "実際に", "架空", "デモ", "本当に注文", "本当に予約"])) {
            return response(lang === "ja"
                ? "ROYAL DINERは卒業制作のために作られた架空のレストランです。メニュー、価格、連絡先、注文、配達、受け取り、予約はデモ用です。情報はブラウザー内に保存され、実際の店舗へ送信されません。支払いも発生しません。"
                : "ROYAL DINER is a fictional restaurant created for a graduation project. The menu, prices, contact details, orders, delivery, pickup and reservations are all demonstration content. Information stays in the browser and is not sent to a real restaurant. No payment is taken.");
        }

        if (previous.topic === "order" && isFollowUp(q) && includesAny(q, ["mobile", "online", "phone", "mobile app", "スマホ", "モバイル", "オンライン"])) {
            return response(mobileOrderAnswer(data, lang), [...menuAction(lang), ...orderAction(lang)], { topic: "order" }, "order");
        }

        if (isFollowUp(q) && previous.topic && previous.topic !== "general") {
            const labels = {
                hours: lang === "ja" ? "営業時間" : "the opening hours",
                order: lang === "ja" ? "ご注文方法" : "ordering",
                reservation: lang === "ja" ? "ご予約" : "reservations",
                "menu-results": lang === "ja" ? "先ほどのメニュー候補" : "the menu options we were just looking at",
                dish: lang === "ja" ? "先ほどの料理" : "the dish we were just discussing",
                restaurant: lang === "ja" ? "レストラン情報" : "the restaurant information",
                cart: lang === "ja" ? "カート" : "your cart"
            };
            const label = labels[previous.topic] || (lang === "ja" ? "先ほどの話題" : "the previous topic");
            const nudge = lang === "ja"
                ? `少し意図をつかみきれなかったようです。先ほどは「${label}」について話していました。「もっと詳しく」「料金は？」「別の候補は？」のように、知りたい点をもう少し具体的に教えてください。`
                : `I may have missed what you meant. We were just discussing ${label}. Try being a little more specific—for example, “tell me more”, “what does it cost?”, or “show me another option”.`;
            const suggestionTopic = ["menu-results", "dish"].includes(previous.topic) ? "menu" : previous.topic;
            return response(nudge, [...menuAction(lang), ...orderAction(lang), ...reservationAction(lang)], previous, suggestionTopic);
        }
        return response(COPY[lang].fallback, [...menuAction(lang), ...orderAction(lang), ...reservationAction(lang)]);
    }

    function appendMessage(role, messageText, actions = [], entryLanguage = language(), persist = true) {
        if (!messages || !messageText) return;
        const article = document.createElement("article");
        article.className = `rd-chatbot-message rd-chatbot-message-${role}`;
        article.dataset.role = role;
        article.lang = entryLanguage;

        if (role === "assistant") {
            const avatar = document.createElement("span");
            avatar.className = "rd-chatbot-message-avatar";
            avatar.setAttribute("aria-hidden", "true");
            const icon = document.createElement("i");
            icon.className = "bi bi-cup-hot-fill";
            avatar.append(icon);
            article.append(avatar);
        }

        const content = document.createElement("div");
        content.className = "rd-chatbot-message-content";
        const bubble = document.createElement("p");
        bubble.className = "rd-chatbot-bubble";
        bubble.textContent = messageText;
        content.append(bubble);

        if (actions.length) {
            const actionRow = document.createElement("div");
            actionRow.className = "rd-chatbot-message-actions";
            actions.forEach(action => {
                if (!action || typeof action.href !== "string" || !/^(?:[a-z0-9_-]+\.html)(?:#[a-z0-9_-]+)?$/i.test(action.href)) return;
                const link = document.createElement("a");
                link.className = "rd-chatbot-action-link";
                link.href = action.href;
                link.textContent = action.label;
                actionRow.append(link);
            });
            if (actionRow.childElementCount) content.append(actionRow);
        }

        article.append(content);
        messages.append(article);
        messages.scrollTop = messages.scrollHeight;
        if (persist) saveHistory(currentHistory());
    }

    function showTyping(show) {
        if (!typing) return;
        typing.hidden = !show;
        if (show) messages.scrollTop = messages.scrollHeight;
    }

    function setPending(value) {
        pending = value;
        if (input) input.disabled = value;
        if (sendButton) sendButton.disabled = value || !input?.value.trim();
    }

    function renderSuggestions(custom = null) {
        if (!suggestions) return;
        const lang = language();
        const list = Array.isArray(custom) && custom.length ? custom : COPY[lang].suggestions;
        suggestions.replaceChildren();
        suggestions.setAttribute("aria-label", COPY[lang].suggestionsLabel);
        list.forEach(([label, prompt]) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "rd-chatbot-suggestion";
            button.textContent = label;
            button.dataset.chatPrompt = prompt;
            suggestions.append(button);
        });
    }

    function sendMessage(messageText) {
        const value = String(messageText || "").trim().slice(0, MAX_MESSAGE_LENGTH);
        if (!value || pending) return;
        appendMessage("user", value, [], language());
        input.value = "";
        resizeInput();
        suggestions.hidden = true;
        setPending(true);
        showTyping(true);
        window.clearTimeout(typingTimer);
        typingTimer = window.setTimeout(() => {
            const reply = getReply(value);
            if (reply.context) saveContext(reply.context);
            showTyping(false);
            appendMessage("assistant", reply.text, reply.actions, language());
            renderSuggestions(reply.suggestions);
            suggestions.hidden = false;
            setPending(false);
            input.focus();
        }, 420);
    }

    function renderHistory() {
        const history = safeReadHistory();
        messages.replaceChildren();
        if (!history.length) {
            appendMessage("assistant", COPY[language()].greeting, [], language(), false);
            suggestions.hidden = false;
            renderSuggestions();
            return;
        }
        history.forEach(entry => appendMessage(entry.role, entry.text, [], entry.language, false));
        suggestions.hidden = false;
        renderSuggestions();
    }

    function applyLanguage() {
        if (!root) return;
        const lang = language();
        const copy = COPY[lang];
        launcher.setAttribute("aria-label", copy.launcher);
        launcher.title = copy.launcherTitle;
        byId("royalChatTitle").textContent = copy.title;
        byId("royalChatStatus").textContent = copy.status;
        byId("royalChatIntro").textContent = copy.intro;
        input.placeholder = copy.placeholder;
        input.setAttribute("aria-label", copy.inputLabel);
        const inputLabel = root.querySelector('label[for="royalChatInput"]');
        if (inputLabel) inputLabel.textContent = copy.inputLabel;
        sendButton.setAttribute("aria-label", copy.send);
        byId("royalChatClose").setAttribute("aria-label", copy.close);
        byId("royalChatClose").title = copy.close;
        byId("royalChatClear").setAttribute("aria-label", copy.clear);
        byId("royalChatClear").title = copy.clear;
        messages.setAttribute("aria-label", copy.conversation);
        typing.querySelector(".rd-chatbot-typing-label").textContent = copy.typing;
        byId("royalChatDisclaimer").textContent = copy.disclaimer;
        renderSuggestions();
        if (!messages.querySelector(".rd-chatbot-message-user")) {
            const first = messages.querySelector(".rd-chatbot-message-assistant .rd-chatbot-bubble");
            if (first) first.textContent = copy.greeting;
        }
    }

    function resizeInput() {
        if (!input) return;
        input.style.height = "auto";
        input.style.height = `${Math.min(input.scrollHeight, 104)}px`;
        if (sendButton) sendButton.disabled = pending || !input.value.trim();
    }

    function openChat() {
        if (isOpen || !panel) return;
        isOpen = true;
        returnFocus = document.activeElement;
        window.clearTimeout(closeTimer);
        panel.hidden = false;
        panel.setAttribute("aria-hidden", "false");
        launcher.setAttribute("aria-expanded", "true");
        requestAnimationFrame(() => {
            panel.classList.add("is-open");
            input.focus();
        });
    }

    function closeChat(restoreFocus = true) {
        if (!isOpen || !panel) return;
        isOpen = false;
        panel.classList.remove("is-open");
        panel.setAttribute("aria-hidden", "true");
        launcher.setAttribute("aria-expanded", "false");
        window.clearTimeout(closeTimer);
        closeTimer = window.setTimeout(() => {
            if (!isOpen) panel.hidden = true;
        }, 190);
        if (restoreFocus) (returnFocus?.focus ? returnFocus : launcher).focus();
    }

    function clearConversation() {
        window.clearTimeout(typingTimer);
        setPending(false);
        showTyping(false);
        saveHistory([]);
        volatileContext = null;
        try { sessionStorage.removeItem(CONTEXT_KEY); } catch (error) { /* Ignore storage errors. */ }
        messages.replaceChildren();
        appendMessage("assistant", COPY[language()].cleared, [], language(), false);
        suggestions.hidden = false;
        renderSuggestions();
        input.value = "";
        resizeInput();
        input.focus();
    }

    function bindEvents() {
        launcher.addEventListener("click", () => isOpen ? closeChat(false) : openChat());
        byId("royalChatClose").addEventListener("click", () => closeChat());
        byId("royalChatClear").addEventListener("click", clearConversation);
        byId("royalChatForm").addEventListener("submit", event => {
            event.preventDefault();
            sendMessage(input.value);
        });
        input.addEventListener("input", resizeInput);
        input.addEventListener("keydown", event => {
            if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                if (!sendButton.disabled) sendMessage(input.value);
            }
        });
        suggestions.addEventListener("click", event => {
            const button = event.target.closest("[data-chat-prompt]");
            if (button) sendMessage(button.dataset.chatPrompt);
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && isOpen) closeChat();
        });
        window.addEventListener("language:changed", applyLanguage);
        window.addEventListener("pagehide", () => window.clearTimeout(typingTimer));
    }

    function loadChatbot() {
        root = byId("royalDinerChatbot");
        panel = byId(ROOT_ID);
        launcher = byId("royalChatLauncher");
        messages = byId("royalChatMessages");
        suggestions = byId("royalChatSuggestions");
        input = byId("royalChatInput");
        sendButton = byId("royalChatSend");
        typing = byId("royalChatTyping");

        if (!root || !panel || !launcher || !messages || !suggestions || !input || !sendButton || !typing) {
            console.warn("ROYAL DINER chatbot markup is missing from this page.");
            return;
        }

        renderHistory();
        applyLanguage();
        bindEvents();
        resizeInput();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadChatbot, { once: true });
    } else {
        loadChatbot();
    }
})();
