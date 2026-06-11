/**
 * @name RemoveChatButtonsRedux
 * @displayName Remove Chat Buttons Redux
 * @description Removes annoying stuff from your Discord client. based on the original RemoveChatButtons plugin by Qb, but with more options and better performance. (See the Settings for all the things you can hide!)
 * @author ITESaurabh
 * @authorId 624286432999112704
 * @version 2.0.0
 * @invite RbHwBSd8DN
 * @source https://github.com/ITESaurabh/BetterDiscordPlugins/RemoveChatButtonsRedux
 * @updateUrl https://raw.githubusercontent.com/ITESaurabh/BetterDiscordPlugins/refs/heads/main/RemoveChatButtonsRedux/RemoveChatButtonsRedux.plugin.js
 */
/*@cc_on
@if (@_jscript)

var shell = WScript.CreateObject("WScript.Shell");
shell.Popup("It looks like you've mistakenly tried to run me directly. That's not how you install plugins. \n(So don't do that!)", 0, "I'm a plugin for BetterDiscord", 0x30);

@else@*/

const PLUGIN_NAME = "RemoveChatButtonsRedux";

const DEFAULT_SETTINGS = {
  emojiButton: false,
  stickerButton: true,
  gifButton: true,
  giftButton: true,
  attachButton: false,
  appsButton: false,
  messageActions: {
    reactionButton: false,
    superReactionButton: false,
    editButton: false,
    forwardButton: false,
  },
  dms: {
    friendsTab: false,
    premiumTab: true,
    snowsgivingTab: false,
    discordBirthdayTab: true,
    shopTab: true,
    questsTab: false,
  },
  channels: {
    publicBadge: false,
    boostBar: true,
    inviteButton: false,
  },
  voice: {
    cameraPanelButton: false,
    screensharePanelButton: false,
    activityPanelButton: false,
    soundboardButton: false,
  },
  callScreen: {
    inviteButton: false,
    cameraButton: false,
    activitiesButton: false,
    soundboardButton: false,
  },
  compatibility: {
    invisibleTypingButton: false,
  },
};

const SETTINGS_LAYOUT = [
  {
    id: "emojiButton",
    name: "Remove Emoji Button",
    note: "Removes the Emoji button from the chat.",
  },
  {
    id: "stickerButton",
    name: "Remove Sticker Button",
    note: "Removes the Sticker button from the chat.",
  },
  {
    id: "gifButton",
    name: "Remove GIF Button",
    note: "Removes the GIF button from the chat.",
  },
  {
    id: "giftButton",
    name: "Remove Gift Button",
    note: 'Removes the "Send a gift" button from the chat.',
  },
  {
    id: "attachButton",
    name: "Remove Attach Button",
    note: "Removes the Attach (+) button from the chat.",
  },
  {
    id: "appsButton",
    name: "Remove Apps Button",
    note: "Removes the Apps launcher button from the chat.",
  },
  {
    category: "messageActions",
    name: "Message Actions",
    settings: [
      {
        id: "reactionButton",
        name: "Remove Reaction Button",
        note: 'Removes the "Add Reaction" button from messages.',
      },
      {
        id: "superReactionButton",
        name: "Remove Super Reaction Button",
        note: 'Removes the "Add Super Reaction" button from messages.',
      },
      {
        id: "editButton",
        name: "Remove Edit Button",
        note: 'Removes the "Edit" button from messages.',
      },
      {
        id: "forwardButton",
        name: "Remove Forward Button",
        note: 'Removes the "Forward Message" button from messages.',
      },
    ],
  },
  {
    category: "dms",
    name: "Direct Messages",
    settings: [
      {
        id: "friendsTab",
        name: "Remove Friends Tab",
        note: "Removes the friends tab button from the DM list.",
      },
      {
        id: "premiumTab",
        name: "Remove Nitro Tab",
        note: "Removes the nitro tab button from the DM list.",
      },
      {
        id: "snowsgivingTab",
        name: "Remove Snowsgiving Tab",
        note: 'Removes the seasonal "Snowsgiving" tab button from the DM list.',
      },
      {
        id: "discordBirthdayTab",
        name: "Remove Discord's Birthday Tab",
        note: 'Removes the seasonal "Discord\'s Birthday" tab button from the DM list.',
      },
      {
        id: "shopTab",
        name: "Remove Shop Tab",
        note: "Removes the Shop tab button from the DM list.",
      },
      {
        id: "questsTab",
        name: "Remove Quests Tab",
        note: "Removes the Quests tab button from the DM list.",
      },
    ],
  },
  {
    category: "channels",
    name: "Channel List",
    settings: [
      {
        id: "publicBadge",
        name: "Remove Public Badge",
        note: 'Removes the "public" badge that covers part of server\'s banner.',
      },
      {
        id: "boostBar",
        name: "Remove Boost Bar",
        note: "Removes the boost progress bar from the channel list.",
      },
      {
        id: "inviteButton",
        name: "Remove Invite Button",
        note: "Removes the invite button from the channel list entries.",
      },
    ],
  },
  {
    category: "voice",
    name: "User Status & Settings Panel (Bottom Left)",
    settings: [
      {
        id: "cameraPanelButton",
        name: "Remove Camera Button",
        note: "Removes the camera button from the panel in the bottom left.",
      },
      {
        id: "screensharePanelButton",
        name: "Remove Screenshare Button",
        note: "Removes the screenshare button from the panel in the bottom left.",
      },
      {
        id: "activityPanelButton",
        name: "Remove Activity Button",
        note: "Removes the activity button from the panel in the bottom left.",
      },
      {
        id: "soundboardButton",
        name: "Remove Soundboard Button",
        note: "Removes the soundboard button from the panel in the bottom left.",
      },
    ],
  },
  {
    category: "callScreen",
    name: "Call Screen",
    settings: [
      {
        id: "inviteButton",
        name: "Remove Invite Button",
        note: 'Removes the "Invite" button from the call screen.',
      },
      {
        id: "cameraButton",
        name: "Remove Camera Button",
        note: "Removes the camera button (and its dropdown) from the call screen bottom bar.",
      },
      {
        id: "activitiesButton",
        name: "Remove Activities Button",
        note: "Removes the activities button from the call screen bottom bar.",
      },
      {
        id: "soundboardButton",
        name: "Remove Soundboard Button",
        note: "Removes the soundboard button from the call screen bottom bar.",
      },
    ],
  },
  {
    category: "compatibility",
    name: "Compatibility",
    settings: [
      {
        id: "invisibleTypingButton",
        name: "Remove Invisible Typing Button",
        note: "Removes the button added by Strencher's InvisibleTyping plugin from the chat.",
      },
    ],
  },
];

module.exports = class RemoveChatButtons {
  constructor() {
    this._onLocaleChange = this._onLocaleChange.bind(this);
  }

  start() {
    this.settings = this._loadSettings();
    this._initModules();
    this._applyStyles();
    this._localeManager?.on("locale", this._onLocaleChange);
  }

  stop() {
    BdApi.DOM.removeStyle(PLUGIN_NAME);
    this._localeManager?.off("locale", this._onLocaleChange);
  }

  // --- Settings ---

  _loadSettings() {
    const saved = BdApi.Data.load(PLUGIN_NAME, "settings") ?? {};
    const merged = {};
    for (const key of Object.keys(DEFAULT_SETTINGS)) {
      if (typeof DEFAULT_SETTINGS[key] === "object") {
        merged[key] = { ...DEFAULT_SETTINGS[key], ...(saved[key] ?? {}) };
      } else {
        merged[key] = key in saved ? saved[key] : DEFAULT_SETTINGS[key];
      }
    }
    return merged;
  }

  _saveSettings() {
    BdApi.Data.save(PLUGIN_NAME, "settings", this.settings);
  }

  // --- Module discovery ---

  _initModules() {
    const {
      Webpack: { Filters, getModule },
    } = BdApi;
    const cls = (obj, key) => {
      const val = obj?.[key];
      return val ? "." + val.replace(/ /g, ".") : "";
    };

    const btnClasses = getModule(
      Filters.byKeys("emojiButton", "stickerButton"),
    );
    this._textAreaSel = cls(btnClasses, "channelTextArea");
    this._emojiSel = cls(btnClasses, "emojiButton");
    this._stickerSel = cls(btnClasses, "stickerButton");
    this._attachSel = cls(btnClasses, "attachButton");
    this._btnContainerSel = cls(btnClasses, "buttonContainer");

    this._msgActionsSel = cls(
      getModule(Filters.byKeys("buttons", "cozyMessage")),
      "buttons",
    );
    const privateChClasses = getModule(Filters.byKeys("privateChannels"));
    this._privateChSel = cls(privateChClasses, "privateChannels");
    this._dmSectionDivSel = cls(privateChClasses, "sectionDivider");
    this._communityBadgeSel = cls(
      getModule(Filters.byKeys("guildIconV2Container", "guildBadge")),
      "guildIconV2Container",
    );
    this._boostBarSel = cls(
      getModule(Filters.byKeys("boostCountText", "progressContainer")),
      "containerWithMargin",
    );
    this._serverInviteBtnSel = cls(
      getModule(Filters.byKeys("inviteButton", "guildDropdown")),
      "inviteButton",
    );
    this._voiceActionsSel = cls(
      getModule(Filters.byKeys("actionButtons", "voiceUsers")),
      "actionButtons",
    );
    this._callScreenSel = cls(
      getModule(Filters.byKeys("bottomControls", "centerControls")),
      "bottomControls",
    );
    this._callScreenBtnContSel = cls(
      getModule(Filters.byKeys("buttonContainer", "buttonSection")),
      "buttonContainer",
    );

    this._localeManager =
      getModule(Filters.byKeys("Messages", "getLocale")) ??
      getModule(Filters.byKeys("Messages", "setLocale"));
  }

  _getMessages() {
    const lm = this._localeManager;
    if (!lm?.Messages) return null;
    return new Proxy(lm.Messages, {
      get: (target, prop) => {
        const m = target[prop];
        if (typeof m === "string") return m;
        if (m?.message) return m.message;
        return prop;
      },
    });
  }

  // --- Style injection ---

  _applyStyles() {
    const s = this.settings;
    const M = this._getMessages();

    const hide = (sel) => (sel ? `${sel}{display:none!important}` : "");

    // Hide by class AND its parent buttonContainer (fixes the gap left by display:none on inner element)
    const inArea = (child) => {
      if (!child || !this._textAreaSel) return "";
      const rules = [hide(`${this._textAreaSel} ${child}`)];
      if (this._btnContainerSel) {
        rules.push(
          hide(`${this._textAreaSel} ${this._btnContainerSel}:has(${child})`),
        );
      }
      return rules.join("\n");
    };

    // Hide by aria-label AND its direct parent wrapper (for buttons without a unique class)
    // Uses CSS :has(> ...) which targets only the DIRECT parent, not all ancestors
    const inAreaByAria = (label) => {
      if (!label || !this._textAreaSel) return "";
      return [
        hide(`${this._textAreaSel} [aria-label="${label}"]`),
        hide(`${this._textAreaSel} *:has(>[aria-label="${label}"])`),
      ].join("\n");
    };

    const aria = (pre, ...labels) => {
      const parts = labels
        .filter(Boolean)
        .map((l) => `${pre || ""}[aria-label="${l}"]`);
      return parts.length ? hide(parts.join(",")) : "";
    };

    const rules = [
      // Chat buttons
      // Gift and GIF are targeted by aria-label (they have no unique CSS class)
      // Using exact aria-label from DOM instead of locale keys (which were broken)
      s.giftButton && inAreaByAria("Send a gift"),
      s.gifButton && inAreaByAria("Open GIF picker"),
      s.emojiButton && inArea(this._emojiSel),
      s.stickerButton && inArea(this._stickerSel),
      s.attachButton && inArea(this._attachSel),
      // Apps button has a stable static class on its wrapper element
      s.appsButton && hide(".app-launcher-entrypoint"),

      // Message actions — hardcoded aria-labels (locale keys were broken)
      s.messageActions.reactionButton &&
        aria(this._msgActionsSel + " ", "Add Reaction"),
      s.messageActions.superReactionButton &&
        aria(
          this._msgActionsSel + " ",
          "Add Super Reaction",
          "Add Burst Reaction",
        ),
      s.messageActions.editButton && aria(this._msgActionsSel + " ", "Edit"),
      s.messageActions.forwardButton &&
        aria(this._msgActionsSel + " ", "Forward Message", "Forward"),

      // DMs — hide the <li> (and any outer wrapper div) rather than just the <a>
      // to prevent invisible-but-present elements and leftover decorative containers
      s.dms.friendsTab &&
        hide(`${this._privateChSel} li:has([href="/channels/@me"])`),
      s.dms.premiumTab &&
        hide(
          `${this._privateChSel} li:has([href="/store"]), ${this._privateChSel} div:has(>li [href="/store"])`,
        ),
      s.dms.snowsgivingTab &&
        hide(
          `${this._privateChSel} li:has([href="//discord.com/snowsgiving"])`,
        ),
      s.dms.discordBirthdayTab &&
        hide(`${this._privateChSel} li:has([href="/activities"])`),
      s.dms.shopTab && hide(`${this._privateChSel} li:has([href="/shop"])`),
      // Quests is wrapped in a shine-decorated div — hide that outer div too
      s.dms.questsTab &&
        hide(
          `${this._privateChSel} li:has([href="/quest-home"]), ${this._privateChSel} div:has(>li [href="/quest-home"])`,
        ),

      // Channels
      s.channels.publicBadge && hide(this._communityBadgeSel),
      s.channels.boostBar && hide(this._boostBarSel),
      s.channels.inviteButton &&
        hide(
          `${this._serverInviteBtnSel}, span:has(>${this._serverInviteBtnSel})`,
        ),

      // Voice panel (bottom left) — buttons use aria-describedby not aria-label, target by aria attribute presence
      s.voice.cameraPanelButton &&
        hide(`${this._voiceActionsSel} button[aria-expanded][aria-pressed]`),
      s.voice.screensharePanelButton &&
        hide(
          `${this._voiceActionsSel} button[aria-pressed]:not([aria-expanded])`,
        ),
      s.voice.activityPanelButton &&
        hide(
          `${this._voiceActionsSel} button:not([aria-expanded]):not([aria-pressed])`,
        ),
      s.voice.soundboardButton &&
        hide(
          `${this._voiceActionsSel} span:has(>div>button[aria-expanded]:not([aria-pressed])), ${this._voiceActionsSel} span:has(>div>button[aria-expanded]:not([aria-pressed])) *`,
        ),

      // Call Screen
      // Invite uses visibility:hidden so layout space is preserved and center bar stays centered
      s.callScreen.inviteButton &&
        this._callScreenSel &&
        `${this._callScreenSel} [aria-label="Invite"]{visibility:hidden!important}`,
      // Camera: hide the whole attachedCaretButtonContainer (button + dropdown caret together)
      s.callScreen.cameraButton &&
        hide(
          `${this._callScreenSel} div:has(>div>[aria-label="Turn On Camera"]), ${this._callScreenSel} div:has(>div>[aria-label="Turn Off Camera"])`,
        ),
      s.callScreen.activitiesButton &&
        this._callScreenBtnContSel &&
        hide(
          `${this._callScreenSel} ${this._callScreenBtnContSel}:has([aria-label="Start An Activity"])`,
        ),
      s.callScreen.soundboardButton &&
        hide(
          `${this._callScreenSel} div:has(>div>[aria-label="Open Soundboard"])`,
        ),

      // Compatibility
      s.compatibility.invisibleTypingButton && hide(".invisibleTypingButton"),
    ].filter(Boolean);

    BdApi.DOM.addStyle(PLUGIN_NAME, rules.join("\n"));
  }

  _onLocaleChange() {
    setTimeout(() => {
      BdApi.DOM.removeStyle(PLUGIN_NAME);
      this._applyStyles();
    }, 1000);
  }

  // --- Settings panel ---

  getSettingsPanel() {
    const panel = document.createElement("div");
    panel.style.cssText = "padding:8px 0;color:var(--text-normal)";

    const makeSwitch = (getValue, onChange) => {
      const label = document.createElement("label");
      label.style.cssText =
        "position:relative;display:inline-block;width:40px;height:24px;flex-shrink:0;cursor:pointer";

      const input = document.createElement("input");
      input.type = "checkbox";
      input.checked = getValue();
      input.style.cssText = "opacity:0;width:0;height:0;position:absolute";

      const track = document.createElement("span");
      const updateTrack = () => {
        track.style.background = input.checked
          ? "var(--brand-experiment,#5865f2)"
          : "var(--background-modifier-accent)";
        knob.style.transform = input.checked
          ? "translateX(16px)"
          : "translateX(0)";
      };

      track.style.cssText =
        "position:absolute;top:0;left:0;right:0;bottom:0;border-radius:24px;transition:.2s";

      const knob = document.createElement("span");
      knob.style.cssText =
        "position:absolute;width:18px;height:18px;left:3px;bottom:3px;background:white;border-radius:50%;transition:.2s";

      updateTrack();

      input.addEventListener("change", () => {
        updateTrack();
        onChange(input.checked);
        this._saveSettings();
        BdApi.DOM.removeStyle(PLUGIN_NAME);
        this._applyStyles();
      });

      track.append(knob);
      label.append(input, track);
      return label;
    };

    const makeItem = (name, note, getValue, onChange) => {
      const row = document.createElement("div");
      row.style.cssText =
        "display:flex;justify-content:space-between;align-items:center;padding:10px 16px;border-radius:4px";
      row.addEventListener(
        "mouseenter",
        () => (row.style.background = "var(--background-modifier-hover)"),
      );
      row.addEventListener("mouseleave", () => (row.style.background = ""));

      const info = document.createElement("div");
      info.style.cssText = "flex:1;margin-right:16px";

      const nameEl = document.createElement("div");
      nameEl.style.cssText =
        "font-size:14px;font-weight:600;color:var(--text-normal)";
      nameEl.textContent = name;

      const noteEl = document.createElement("div");
      noteEl.style.cssText =
        "font-size:12px;color:var(--text-muted);margin-top:2px";
      noteEl.textContent = note;

      info.append(nameEl, noteEl);
      row.append(info, makeSwitch(getValue, onChange));
      return row;
    };

    const makeCategory = (title) => {
      const wrapper = document.createElement("div");
      wrapper.style.cssText = "margin-top:16px";

      const header = document.createElement("div");
      header.style.cssText =
        "font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--channels-default);padding:4px 16px 6px";
      header.textContent = title;

      const divider = document.createElement("div");
      divider.style.cssText =
        "height:1px;background:var(--background-modifier-accent);margin:0 16px 4px";

      wrapper.append(header, divider);
      return wrapper;
    };

    for (const entry of SETTINGS_LAYOUT) {
      if (entry.category) {
        const cat = makeCategory(entry.name);
        for (const item of entry.settings) {
          cat.append(
            makeItem(
              item.name,
              item.note,
              () => this.settings[entry.category][item.id],
              (val) => {
                this.settings[entry.category][item.id] = val;
              },
            ),
          );
        }
        panel.append(cat);
      } else {
        panel.append(
          makeItem(
            entry.name,
            entry.note,
            () => this.settings[entry.id],
            (val) => {
              this.settings[entry.id] = val;
            },
          ),
        );
      }
    }

    return panel;
  }
};
/*@end@*/
