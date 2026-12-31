import LegalPageShell from "@/components/LegalPageShell";
import LegalCard, { BulletList, Clause } from "@/components/LegalCard";
import {
  LegalContactCard,
  PolicyLink,
  RelatedLegalCard,
  SupportEmail,
} from "@/components/LegalBits";
import { COMPANY_NAME, PRIVACY_LAST_UPDATED } from "@/lib/legal";

export default function PrivacyPolicy() {
  return (
    <LegalPageShell title="Privacy Policy" lastUpdated={PRIVACY_LAST_UPDATED}>
      <LegalCard icon="shield" title="1. Introduction">
        <p>
          {COMPANY_NAME} (&quot;we,&quot; &quot;our,&quot; &quot;us&quot;) operates the Dodge mobile
          application (hereinafter called &quot;Dodge&quot;) and related services at dodgeapp.com, and is
          committed to protecting your privacy. This Privacy Policy explains how we collect, use, store,
          disclose and safeguard your information when you use Dodge.
        </p>
        <p>
          We comply with the Protection of Personal Information Act, 4 of 2013 (POPIA) of South Africa, the
          General Data Protection Regulation (GDPR) of the European Union, the Apple App Store compliance
          guidelines, the Google Play Developer Program Policies and other applicable global privacy laws.
        </p>
        <p>
          Dodge is available on iPhone through the Apple App Store and on Android through Google Play.
          This Privacy Policy applies to both. Where the Android app works differently, we say so.
        </p>
        <p>
          By creating an account or using Dodge, you agree to this Privacy Policy. If you do not agree,
          please do not use Dodge.
        </p>
        <p>We have appointed an Information Officer as required in terms of POPIA.</p>
      </LegalCard>

      <LegalCard icon="database" title="2. Information we collect">
        <p>Depending on how you use Dodge, we may collect:</p>
        <BulletList
          items={[
            "Personal Information: Full Name, email address, phone number, profile details, including a profile photo.",
            "Usage Data: App activity, device type, operating system, IP Address.",
            "Communications: Messages shared within trusted groups.",
            "Authentication data: one-time verification codes, the delivery status of the WhatsApp or SMS messages that carry them, and related logs used to sign in, verify your email, reset your password, or change your contact details. When your account is used on a new phone, we email you the phone's model and the approximate place of the sign-in.",
            "Location data: precise GPS coordinates, including in the background when you grant permission, used for live map features, safety alerts, and, if enabled, trip history.",
            "Movement and presence data: inferred activity (for example walking, running, cycling, driving, or stationary), approximate speed while running, cycling or driving, online/presence status, and whether your phone is charging or in Low Power Mode or Battery Saver, shared with your circles.",
            "Trip history data: if enabled, completed journey summaries including start and end times, start and end coordinates, a simplified route, distance, inferred transport mode, and short place labels (for example a street name). High-frequency GPS samples used to detect trips remain on your device and are not uploaded.",
            "Circle and social safety data: circle memberships, shared live locations, invite codes, saved places, presence pings, and unsafe status alerts you send or receive.",
            "Community safety reports: locations and optional descriptions you submit when reporting that you feel unsafe, plus aggregated unsafe-report pins shown on the map.",
            "Community Forums content: posts, comments and reactions (“Thanks” and “Seen too”) you make, with your username and profile photo, the forum and category, any safety reasons you choose, and, if you attach one to a safety warning, a location rounded to about 170 metres.",
            "Community Forums location records: when you use Dodge and, if you allow background location, while it is closed, the suburb and city you are in, the cities you were found in over the last 30 days, the suburbs you visited most over the last 60 days, and, for 24 hours, the approximate area (about 0.74 km²) of your last check. Your exact coordinates are not stored.",
            "Community Forums safety and moderation records: your acceptance of the Community Guidelines, reports you make or that are made about you or your content, users you block, automated moderation results, moderation decisions, strikes and restrictions, and a coded (HMAC) strike record linked to your phone number and email address.",
            "Safety zone / pass-through contribution data: if enabled, the date and the keys of the small map cells (or areas) you pass through, recorded at most once per account per cell per day, together with approximate coordinates and, where available, a street name. One day's contribution can include several cell keys, and observations may be held briefly on your device before they are uploaded. This is not a continuous, ordered record of your trip.",
            "Aggregated community risk zone data: risk scores, tiers, summary measures, and map geometry computed by our servers by pooling unsafe reports and pass-through activity from many users. Contributor identities are not shown on the map.",
            "Risk-zone processing data: to de-duplicate contributions, limit any one account's influence, and prevent abuse, our servers may keep account-associated or pseudonymous (coded, not named) summaries of your pass-through and report contributions. These are used only on our servers and are not shown to other users.",
            "Notifications data: device push tokens (APNs/FCM), notification preferences, and delivery-related metadata.",
            "Photos and camera: the profile photo you take with your camera or choose from your photo library. On Android, Dodge uses the system photo picker, so it only receives the photo you select and does not access the rest of your library.",
            "Address and place searches: text you type into a place or address search field, which is sent to Google Places on Android (and Apple on iOS) to suggest matching places.",
            "App integrity data: on Android, Firebase App Check uses Google Play Integrity to confirm that requests come from a genuine, unmodified copy of Dodge on a genuine device. This produces device and app attestation signals that are processed by Google.",
            "No analytics or crash reporting: Dodge does not use analytics or crash-reporting SDKs on iOS or Android, and does not collect usage analytics, crash logs, or diagnostics.",
            "Support and feedback: messages you send through the in-app support form or feedback flows, plus basic device and app version information.",
            "Voluntary Contributions: if you request voluntary contributions for the benefit of Dodge Labs in the App, payment references are processed by our payment provider, the Apple App Store or Google Play (Google Play Billing). If you contribute through dodgeapp.com, your payment is made on Paystack or PayPal, and we receive the details they share with merchants, such as your name, email address, the amount, and a payment reference. We do not store full card details on our servers.",
            "Payment information: If you purchase a subscription through the Apple App Store, your subscription will automatically renew unless cancelled at least 24 hours before the end of the current billing cycle. You can manage or cancel your subscription at any time through your iOS device settings. Refunds for App Store purchases are handled directly by Apple in accordance with their policies. If you purchase through Google Play, the purchase is processed by Google Play Billing, you can manage or cancel subscriptions in the Google Play Store app under Payments & subscriptions, and refunds are handled by Google under the Google Play refund policies.",
            "Technical data: app interactions, timestamps, and information needed to operate, secure, and debug the service.",
          ]}
        />
      </LegalCard>

      <LegalCard icon="tune" title="3. How we use your information">
        <p>We process your information to:</p>
        <BulletList
          items={[
            "Provide and improve App functionality.",
            "Enable secure communication within trusted groups.",
            "Comply with legal obligations.",
            "Send updates, notifications, or support messages (with consent).",
            "Prevent fraud, abuse, or unauthorised access.",
            "Create and manage your account.",
            "Authenticate you/your details via phone or email verification.",
            "Provide circle-based live location sharing and presence features.",
            "Detect completed journeys and show trip history to you, and, if you enable sharing, to circle members who can see your location.",
            "Show your movement status, approximate speed while moving, and online status to circle members when enabled.",
            "Send safety-related notifications (for example proximity alerts, place arrivals or departures, circle unsafe alerts, and report reminders).",
            "Display community unsafe-report pins and aggregated risk zones on the map.",
            "Compute and update community risk zones from pooled pass-through and report activity.",
            "Send alerts when you or circle members enter published community risk zones (if enabled).",
            "Run Community Forums: place you in your suburb and city forums, show posts and comments, check eligibility for safety warnings, and send forum notifications.",
            "Moderate Community Forums: screen posts and comments, handle reports, prevent spam and abuse, apply strikes and restrictions, and stop banned users from returning.",
            "Process voluntary contributions (if applicable) and process payments (if applicable).",
            "Respond to support requests and feedback.",
            "Maintain security, prevent abuse, enforce our terms, and comply with law.",
            "Improve reliability and performance of Dodge.",
          ]}
        />
      </LegalCard>

      <LegalCard icon="balance" title="4. Legal basis for processing">
        <p>We process personal data under the following legal bases:</p>
        <Clause n="4.1">Consent (GDPR Art. 6(1)(a)): For optional features and marketing.</Clause>
        <Clause n="4.2">Contractual necessity (GDPR Art. 6(1)(b)): To provide App services.</Clause>
        <Clause n="4.3">Legal Obligation (GDPR Art. 6(1)(c)): To comply with laws.</Clause>
        <Clause n="4.4">Legitimate Interests (GDPR Art. 6(1)(f)): To improve and secure Dodge.</Clause>
        <Clause n="4.5">
          For Community Forums, we rely on contractual necessity to provide the forums you choose to use, and
          on our legitimate interests in keeping users safe, preventing abuse and enforcing our Community
          Guidelines to moderate content and keep the strike record described in section 9A. Under POPIA, this
          processing is necessary to pursue our legitimate interests and those of other users (section
          11(1)(f)).
        </Clause>
      </LegalCard>

      <LegalCard icon="share" title="5. Data sharing and transfers">
        <Clause n="5.1">We do not sell your personal information/data.</Clause>
        <Clause n="5.2">
          Data may be shared with trusted service providers (hosting, analytics, payment processors). The
          providers we use are listed in section 13.
        </Clause>
        <Clause n="5.3">
          Where personal information is transferred outside South Africa, we do so only as section 72 of
          POPIA allows: where the recipient is bound by a law, binding corporate rules or a binding agreement
          that gives the information an adequate level of protection, or where the transfer is necessary to
          perform our agreement with you, for example to deliver a verification code to your phone. Where
          personal data is transferred outside the EU, we rely on appropriate safeguards such as adequacy
          decisions, Standard Contractual Clauses, or binding corporate rules, in line with the GDPR.
        </Clause>
      </LegalCard>

      <LegalCard icon="manage_accounts" title="6. Your rights">
        <Clause n="6.1">Depending on your jurisdiction, you may have rights to:</Clause>
        <BulletList
          items={[
            "Access your data",
            "Correct inaccurate data",
            "Request deletion (“right to be forgotten”)",
            "Restrict or object to processing",
            "Data portability",
            "Withdraw consent at any time",
          ]}
        />
        <Clause n="6.2">
          Users located in the EU retain all rights under the GDPR regardless of the governing law of these
          Terms. This includes the right to lodge a complaint with a supervisory authority in their country
          of residence.
        </Clause>
        <Clause n="6.3">
          In addition to GDPR and POPIA, users outside South Africa and the EU may also have rights under
          their local consumer protection or privacy laws. We will respect applicable rights where required
          by law.
        </Clause>
      </LegalCard>

      <LegalCard icon="schedule" title="7. Children's data">
        <Clause n="7.1">
          Dodge is not directed to children under 13 (or under 16 in the EU). We do not knowingly collect
          data from minors without parental or guardian consent.
        </Clause>
        <Clause n="7.2">
          For users located in the EU, if you are under 16 years old, we require verifiable parental or
          guardian consent before collecting or processing your personal information.
        </Clause>
        <Clause n="7.3">
          Verification may include confirmation through email, phone, or other appropriate methods.
        </Clause>
      </LegalCard>

      <LegalCard icon="location_on" title="8. Location data">
        <Clause n="8.1">
          Dodge is built around location-based functionality. With your permission, we collect your
          location both in the foreground and in the background, including when the Dodge app is not open.
          This enables us to share your location with circles you have joined, detect when you are near
          reported danger areas, determine whether you enter designated community risk zones, provide
          location-based alerts, update your presence status, keep your Community Forums area up to date so you
          get notifications for the area you are in, and, if trip history is enabled, detect completed
          journeys.
        </Clause>
        <Clause n="8.1A">
          If pass-through contribution is enabled, location fixes collected in the foreground or background
          may also be used to record pass-through contributions for the small map cells you pass through
          (see section 10). This setting is separate from circle location sharing, the risk-zone map, and
          risk-zone alerts.
        </Clause>
        <Clause n="8.2">
          You may restrict or disable location access through your device settings. Please note that
          certain Dodge features may not function properly without location permission. Within Dodge, you
          can also manage and control whether your location is shared with members of a particular circle.
        </Clause>
        <Clause n="8.3">
          Your live location is shared only with members of the circles you have joined, in accordance with
          your in-app location-sharing settings. Your live location is not made available to the public or
          shared with the public internet at large.
        </Clause>
      </LegalCard>

      <LegalCard icon="location_on" id="background-location" title="8A. Background location on Android">
        <p className="font-medium text-foreground">
          Dodge collects location data to enable circle location sharing, circle safety alerts, community
          risk-zone alerts, presence status, Community Forums notifications for the area you are in, and, if
          enabled, trip history and pass-through contribution, even when the app is closed or not in use.
        </p>
        <Clause n="8A.1">
          On Android, background location is only collected if you choose &quot;Allow all the time&quot;
          in your device&apos;s location settings. Before asking, Dodge shows an in-app notice explaining
          what is collected and why. You can choose &quot;Allow only while using the app&quot; instead;
          Dodge will still work while open, but circle members will not see your live location and you
          will not receive location-based safety alerts while the app is closed.
        </Clause>
        <Clause n="8A.2">
          Android only delivers background location to a foreground service, so while Dodge is sharing
          your location in the background it shows an ongoing notification. Stopping location sharing, or
          changing the permission in your device settings, stops background collection.
        </Clause>
        <Clause n="8A.3">
          Dodge also asks for the physical activity permission on Android, used with your location to
          work out whether you are walking, running, driving, or stationary, for movement status and trip
          detection. You can refuse it; movement status may then be less accurate.
        </Clause>
        <Clause n="8A.4">
          Background location is used only for the features described in this Privacy Policy. It is not
          used for advertising, and it is not sold.
        </Clause>
      </LegalCard>

      <LegalCard icon="route" title="Trip history">
        <p>
          When trip history is enabled, Dodge automatically detects completed journeys on your primary
          signed-in device and builds a personal trip summary. Trip history is a record of past journeys.
          It is not live tracking and is separate from circle live-location sharing.
        </p>
        <p>
          High-frequency location samples used to detect trips remain on your device for a short period
          (currently about 3 days) and are not uploaded. Completed trip summaries may include start and
          end times, start and end coordinates, a simplified route, distance, inferred transport mode, and
          short place labels. Those summaries are stored on your device and synced to our servers so you
          can see them on your other devices. We generally keep completed trip summaries for about 3 days.
        </p>
        <p>
          To generate place labels and align routes to roads, Dodge may send relevant coordinates to Apple
          location and mapping services on your device, or, on Android, to the Android geocoder, which is
          typically provided by Google. Map preview images for trip cards are generated on your device and
          are not uploaded.
        </p>
        <p>
          You and, if sharing is enabled, members of circles with whom you share your location may view
          trips from the last 3 days. You can turn trip history off, or stop sharing trips with circles,
          under Settings → Safety Map Data. Turning trip history off stops recording and deletes saved
          trips. Turning sharing off removes trips from other members&apos; view while keeping your local
          history.
        </p>
      </LegalCard>

      <LegalCard icon="group" title="9. Circles, alerts & community reports">
        <Clause n="9.1">
          Dodge allows you to create or join private circles consisting of trusted contacts. Members of a
          circle may have access to information that you choose to share with that circle, including your
          profile information, live location, movement or presence status, safety alerts that you
          initiate, automatically generated alerts such as risk-zone entry alerts, and, where trip sharing
          is enabled, your recent trip history.
        </Clause>
        <Clause n="9.1A">
          If you share your location with a circle and enter a published community risk zone, Dodge may
          automatically send that circle a risk-zone entry alert. The alert may include your current
          location, your movement status, and information about the zone. It is sent only to circles with
          which you are sharing your location, and is not shared publicly. Whether a circle member is
          notified depends on that member&apos;s own notification preferences.
        </Clause>
        <Clause n="9.2">
          If you report that you feel unsafe, Dodge may collect and retain the location of the report and
          other information relating to the report. You may subsequently be prompted to provide a brief
          reason or additional details. Safety reports submitted by users may be displayed on the Dodge map
          to other signed-in Dodge users as aggregated pins. Such reports are not intended to identify the
          individual who submitted the report.
        </Clause>
        <Clause n="9.2A">
          For ten minutes after you submit an unsafe report, the app may keep a short list of your recent
          report locations and times on your device, so that it does not send you or your circles a
          duplicate risk-zone entry alert for the area you just reported. This list stays on your device, is
          not uploaded separately, and each entry is removed after ten minutes. Your report itself is
          submitted as described above.
        </Clause>
        <Clause n="9.3">
          You should only add individuals to a private circle where they are aware of and have consented to
          being included. You are responsible for using Dodge&apos;s circle and sharing features
          appropriately and for ensuring that your use of these features respects the privacy and
          preferences of other users.
        </Clause>
      </LegalCard>

      <LegalCard icon="group" id="community-forums" title="9A. Community Forums">
        <Clause n="9A.1">
          Community Forums are suburb and city forums where signed-in users can post safety warnings, general
          posts and questions, comment, and react. Using them is optional. The rules for posting are in our{" "}
          <PolicyLink to="/community-guidelines">Community Guidelines</PolicyLink>.
        </Clause>
        <Clause n="9A.2">
          <span className="font-semibold">What other users see.</span> Your posts and comments, with your
          username and profile photo, can be read by any signed-in Dodge user, including people browsing a
          forum from elsewhere. Reaction totals are shown on each post, but other users cannot see who
          reacted. If you attach a location to a safety warning, other users see it rounded to the centre of
          an area about 170 metres across; your exact position is not stored with the post. Other users
          cannot see which forums you are in, where you have been located, your reports, your blocks, or your
          strikes.
        </Clause>
        <Clause n="9A.3">
          <span className="font-semibold">Finding your forums.</span> When you open Dodge or
          Community Forums, the app sends your current location to our servers to work out which suburb and
          city you are in. If you allow background location, it may also do this while Dodge is closed, when
          you have moved about 500 metres or more, or from time to time if you have not moved, so that you
          get forum notifications for the area you are in. While Dodge is closed, it does this at most about
          every 15 minutes. Suburbs found while Dodge is closed are not added to your visited suburbs or to
          the list of cities below. Your phone keeps the time and rounded position (to about 110 metres) of
          its last check until you log out. Our servers do not store or log the coordinates. They keep your current
          suburb and city; a list of cities you were found in, each kept for 30 days and used to decide
          whether you can post safety warnings there; up to 8 suburbs you visited and on how many days, over
          the last 60 days, used to choose up to 2 home suburbs for forum notifications; and, for 24 hours,
          the approximate area (about 0.74 km²) of your last check, used only to detect impossible jumps in
          location. If you do not allow location access, you can still find forums by searching, but you
          cannot post safety warnings.
        </Clause>
        <Clause n="9A.4">
          <span className="font-semibold">Phone verification.</span> To post or comment, your account must
          have a phone number verified by a one-time code. We check this on our servers; your phone number is
          not shown to other users.
        </Clause>
        <Clause n="9A.5">
          <span className="font-semibold">Automated moderation.</span> Every post and comment is checked
          before other users see it. We send its title and text to OpenAI&apos;s moderation service. Where a
          closer judgement is needed, or the post is reported, we send the text, with its category, any safety
          reasons and the forum&apos;s country, to Google&apos;s Gemini model on Vertex AI. We do not send your
          name, username, account ID, phone number, email address or location to either service. OpenAI and
          Google process this text as our service providers to return a moderation result.
        </Clause>
        <Clause n="9A.6">
          <span className="font-semibold">Decisions about you.</span> Automated moderation may publish,
          collapse, hold, hide or reject a post or comment, issue a strike, and, under the strike rules in the
          Community Guidelines, pause your posting or ban you from forums. These decisions affect only your
          ability to use Community Forums. Content suggesting a threat to life, a risk to a child, or
          self-harm is sent to a person on the Dodge team. You can ask for any automated decision to be
          reviewed by a person by contacting us (see section 15).
        </Clause>
        <Clause n="9A.7">
          <span className="font-semibold">Reports and blocks.</span> When you report a post, comment or user,
          we store the report with your account ID, a coded (HMAC) version of your account ID, the reason and
          any note you add. The person you report is not told who reported them. The Dodge team sees reports
          with a short code in place of your identity. When you block someone, we store that in your account so
          you no longer see their content and they cannot comment on or react to your posts or reply to your
          comments.
        </Clause>
        <Clause n="9A.8">
          <span className="font-semibold">Strike record.</span> If you receive a strike, we record it, with
          its reason and date and whether it led to a ban, under a coded identifier made from your phone
          number and, separately, from your email address, using a keyed hash (HMAC) with a secret key. The
          record does not contain your phone number or email address in readable form. It lets us carry active
          strikes and bans over to a new account created with the same phone number or email address, so that
          deleting an account cannot be used to avoid enforcement. It is kept for 12 months after your most
          recent strike and then deleted automatically, including if you have deleted your account. Strikes
          themselves stop counting after 90 days. We keep this record on the basis of our legitimate interest
          in protecting users from abuse, as permitted by POPIA and the GDPR. You can object to it or ask
          about it by contacting us.
        </Clause>
        <Clause n="9A.9">
          <span className="font-semibold">Moderation records.</span> When content is reported, hidden,
          rejected or reviewed, we keep a record of the moderation: the automated results, the decision, the
          report tally, and an excerpt of the content with the author&apos;s username. Moderation records
          about content you posted also include a copy of that content. Moderation records, including
          reports, moderation decisions, the review queue and the audit log, are kept for 12 months from
          the last action on them, then deleted, unless we must keep them longer for a legal claim or a
          request from the authorities. They are kept for that period even if the content or account is
          deleted, so we can deal with repeat abuse, appeals and legal claims.
        </Clause>
      </LegalCard>

      <LegalCard icon="map" title="10. Safety zones and community risk areas">
        <Clause n="10.1">
          Dodge may display community risk zones on the map. These are highlighted areas derived by pooling
          community activity from many users. Risk zones are designed to combine evidence from multiple
          contributors: Dodge de-duplicates contributions, limits how much any one account can influence
          the result, and requires sufficient unsafe-report support before an area is published. Your own
          reports and pass-through contributions still form part of that pooled evidence. Community risk
          zones are generated using:
        </Clause>
        <BulletList
          items={[
            "Unsafe reports submitted by Dodge users. Each unsafe report also contributes to the measure of activity or presence within the relevant area; and",
            "Optional pass-through contributions, which allow Dodge to estimate how much activity passes through an area. If this feature is enabled under Settings → Safety Map Data, Dodge records a pass-through at most once per account per small map cell per day. A zone shown on the map can cover several cells, so one journey through a zone may contribute more than one cell.",
          ]}
        />
        <Clause n="10.1A">
          Evidence is calculated for small map cells. Our servers may combine nearby cells that have
          sufficient support into a single zone, so a zone may have an irregular shape, may contain gaps,
          and may show different risk levels in different parts.
        </Clause>
        <Clause n="10.2">
          Pass-through contribution is enabled by default, but you may disable it at any time through your
          settings. When enabled, a pass-through contribution is associated with your account and may
          include your user ID, the relevant cell or area key, the date, approximate coordinates, and, where
          available, the relevant street name. The app may hold individual observations on your device
          briefly before uploading them, and one day&apos;s upload may contain several cell keys. Dodge does
          not use this feature to build a continuous, ordered record of your trip or maintain a continuous
          history of your movements.
        </Clause>
        <Clause n="10.2A">
          If you turn pass-through contribution off, Dodge stops recording new pass-through contributions
          and deletes pass-through observations that are stored on your device and have not yet been
          uploaded. Contributions that were already uploaded are kept and deleted as described in section
          14. Turning this setting off does not turn off the risk-zone map, risk-zone alerts, circle
          location sharing, or the risk-zone entry alerts described in section 9.1A, and unsafe reports you
          submit continue to contribute to risk-zone calculations.
        </Clause>
        <Clause n="10.3">
          Our servers weight activity by recency, so recent unsafe reports and pass-through activity have
          more influence than older activity, and older activity counts for progressively less or stops
          counting. We use this weighted information to calculate risk scores and corresponding risk tiers,
          such as Elevated, High, and Very High. The weighting method and period may change as we improve
          the calculation.
        </Clause>
        <Clause n="10.4">
          We combine community reports and travel activity to show general safety patterns. These maps are
          for information only and should not replace your own judgment.
        </Clause>
        <Clause n="10.5">
          A community risk zone is created and published only when an area has accumulated a sufficient
          number of unsafe reports to meet the applicable threshold for a risk tier. Pass-through activity
          does not, by itself, create a community risk zone. Instead, pass-through activity provides
          context regarding the volume of people travelling through an area and is used as a denominator in
          the risk calculation. Consequently, an area with substantial pass-through activity but relatively
          few unsafe reports may have a lower assessed risk level.
        </Clause>
        <Clause n="10.6">
          Where available, you may optionally enable a developer or testing view to see unpublished zones
          that are still being formed and have not yet met the threshold for publication.
        </Clause>
        <Clause n="10.7">
          Other signed-in Dodge users may see published community risk zones and aggregated summary
          measures, such as unsafe-report counts and measures of pass-through activity. Some measures may
          be totals and others may be recency-weighted or estimated, so they are not exact counts of people
          or trips. Other users will not be able to identify which individuals contributed to them.
        </Clause>
        <Clause n="10.8">
          Community risk-zone map overlays and detailed zone information are separate from individual
          unsafe-report pins and from live location sharing, and are shown to signed-in users only in
          aggregate. Your live location is shared only with members of the relevant private circles,
          subject to your in-app sharing settings. If you share your location with a circle, the risk-zone
          entry alerts described in section 9.1A may include your current location and movement status.
          These alerts are not shared publicly.
        </Clause>
        <Clause n="10.9">
          Community risk zones and alerts are generated through aggregated reports and pass-through
          contributions. These are informational only and do not involve automated decision-making that
          produces legal or similarly significant effects on individual users.
        </Clause>
      </LegalCard>

      <LegalCard icon="notifications" title="11. Push notifications">
        <Clause n="11.1">
          If you enable push notifications, we use your device&apos;s push notification token to deliver
          alerts and notifications that you have opted to receive. These may include circle safety alerts,
          proximity warnings, shared-place events, follow-up notifications relating to safety reports, and,
          where enabled, notifications when you or a member of one of your circles enters a published
          community risk zone.
        </Clause>
        <Clause n="11.1A">
          Push notifications are delivered through Apple Push Notification service on iOS and Firebase
          Cloud Messaging on Android. On Android, Dodge also uses silent Firebase Cloud Messaging messages
          to refresh your presence for your circles; these are not shown to you.
        </Clause>
        <Clause n="11.1B">
          Notifications about your own entry into a risk zone and notifications about circle members
          entering risk zones are separate preferences. Turning off your own risk-zone notification does
          not by itself stop risk-zone entry alerts being sent to circles with which you share your
          location; those follow your per-circle location-sharing settings.
        </Clause>
        <Clause n="11.1C">
          Community Forums may send you notifications about comments on your posts and replies to your
          comments, safety warnings in your current or home suburb (at most 3 a day), new questions and
          general posts in those suburbs (grouped together, without a sound, and at most 4 a day), and
          moderation notices such as a removal, a posting pause or a forum ban. Safety warnings,
          questions and general posts are not sent between 22:00 and 06:00 local time. To send them only to
          devices that can show them, we record which of your devices run a version of
          Dodge that supports forum notifications. You can turn off reply,
          safety-warning, question and general post notifications separately in the app; moderation notices are always sent. No notifications are sent between users who have
          blocked each other.
        </Clause>
        <Clause n="11.2">
          You can manage notification categories and preferences within Dodge and may disable notifications
          through your device settings.
        </Clause>
      </LegalCard>

      <LegalCard icon="share" title="12. How we share information">
        <p>We may share information:</p>
        <Clause n="12.1">
          With other Dodge users in your private circles, in accordance with the features described in this
          Privacy Policy and your in-app sharing settings;
        </Clause>
        <Clause n="12.2">
          With service providers that assist us in operating and delivering Dodge, subject to contractual
          or other appropriate obligations relating to the protection and processing of your information;
        </Clause>
        <Clause n="12.3">
          Where disclosure is required or permitted by applicable law, regulation, legal process, or where
          reasonably necessary to protect our rights, the rights of our users, or the safety and security
          of Dodge and its users; and
        </Clause>
        <Clause n="12.4">
          In connection with a merger, acquisition, restructuring, financing, or sale of all or part of our
          business or assets, subject to providing notice where required by applicable law.
        </Clause>
      </LegalCard>

      <LegalCard icon="dns" title="13. Service providers">
        <p>We use trusted third-party service providers to operate and support Dodge, including:</p>
        <BulletList
          items={[
            "Google Firebase – Firebase Authentication (sign-in), Cloud Firestore (cloud database), Cloud Storage for Firebase (profile photos), Cloud Functions for Firebase (backend services), Firebase Cloud Messaging (push notifications on Android and delivery infrastructure), and Firebase App Check with Google Play Integrity (app integrity on Android);",
            "Google Maps Platform – on Android, the Maps SDK for Android displays the map, and the Places API suggests places from the text you type into search fields;",
            "Google Play – Android app distribution and, where available, Google Play Billing for in-app purchases;",
            "Meta Platforms (WhatsApp Business Platform) – delivery of one-time verification codes by WhatsApp, using your phone number and the code;",
            "SMSPortal – a South African SMS gateway that delivers verification codes by SMS to phone numbers in South Africa, Namibia, Botswana, Lesotho and Eswatini when WhatsApp does not deliver them;",
            "Twilio – delivery of verification codes by SMS to phone numbers in other countries when WhatsApp does not deliver them (Twilio Programmable Messaging), and, for phone numbers in the United States, Canada and India, sending verification codes by WhatsApp or SMS and checking them (Twilio Verify);",
            "Email delivery providers – used by our backend to send verification, account, and service-related emails;",
            "Apple – maps through Apple MapKit (including reverse geocoding and road-routing used for trip history), push-notification delivery on iOS, and App Store distribution; and",
            "Paystack and PayPal – processing voluntary contributions made through dodgeapp.com. They act under their own terms and privacy policies when you pay on their sites;",
            "OpenAI – automated moderation of Community Forums posts and comments (the text only, as described in section 9A);",
            "Google Cloud Vertex AI (Gemini) – automated moderation judgements on Community Forums posts and comments (the text only, as described in section 9A);",
            "Resend – processing and delivery of messages submitted through the Dodge support contact form on dodgeapp.com.",
          ]}
        />
        <p>
          These service providers process information on our behalf to provide, maintain, and support
          Dodge. Their respective privacy policies may also apply to their processing of your information,
          including the{" "}
          <a
            href="https://policies.google.com/privacy"
            className="font-semibold text-primary transition-opacity hover:opacity-80"
          >
            Google Privacy Policy
          </a>{" "}
          and{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            className="font-semibold text-primary transition-opacity hover:opacity-80"
          >
            Privacy and Security in Firebase
          </a>

          . Dodge&apos;s data is stored and processed by Google Cloud in the United States, under the
          safeguards described in section 5.3.
        </p>
        <p>
          Text sent for Community Forums moderation is processed by OpenAI in the United States, and by
          Google&apos;s Vertex AI global service, which may process it in any region where Google offers
          Gemini. These transfers are also covered by the safeguards in section 5.3.
        </p>
        <p>
          To send you a verification code, we give your phone number and the code to the provider that
          delivers it, and we receive a delivery status back. Meta and Twilio process this information
          outside South Africa, including in the United States. SMSPortal is based in South Africa; for
          numbers in Namibia, Botswana, Lesotho and Eswatini, the message is passed to a mobile network in
          that country. These transfers are covered by section 5.3.
        </p>
      </LegalCard>

      <LegalCard icon="database" id="data-safety" title="13A. Data collected and shared (Google Play Data safety)">
        <p>
          This summary matches what we declare in the Google Play Data safety section. All data is
          encrypted in transit, and you can ask us to delete it (see section 15A).
        </p>
        <BulletList
          items={[
            "Location (precise and approximate): collected for app functionality and account management; shared with circle members you choose, including in risk-zone entry alerts; not optional if you use location features, although pass-through contribution can be turned off in Settings → Safety Map Data.",
            "Personal info (name, email address, phone number, user ID): collected for app functionality, account management, and security.",
            "Photos: your profile photo, collected for app functionality and shown to your circle members; optional.",
            "Messages and user content: unsafe reports, circle content, Community Forums posts, comments and reactions, and support messages, collected for app functionality, moderation and support. Forum posts and comments are shown to other signed-in Dodge users.",
            "App activity (place and address searches): collected for app functionality. We do not collect crash logs, diagnostics, or usage analytics.",
            "Device or other IDs (push token, App Check attestation): collected for app functionality and security.",
            "Purchase history: only if you make an in-app purchase, processed by Apple or Google.",
          ]}
        />
        <p>
          &quot;Shared&quot; in Google Play&apos;s sense means transferred to a third party other than a
          service provider acting on our behalf. We share your location, profile, and status only with the
          circle members you choose. We do not sell data or use it for advertising.
        </p>
      </LegalCard>

      <LegalCard icon="lock" title="14. Data security and retention">
        <Clause n="14.1">
          We retain personal information only for as long as reasonably necessary to fulfil the purposes
          described in this Privacy Policy, provide and maintain Dodge, or comply with applicable legal
          obligations. Subject to applicable law, you may request deletion of your personal information at
          any time.
        </Clause>
        <Clause n="14.2">
          We implement reasonable technical and organisational measures designed to protect your information
          against unauthorised access, loss, misuse, alteration, or disclosure. These measures include
          access controls and encrypted transmission using HTTPS/TLS. However, no method of transmitting or
          storing information is completely secure, and we cannot guarantee absolute security.
        </Clause>
        <Clause n="14.3">
          We generally retain personal information for as long as your account remains active and for as
          long as reasonably necessary to provide the service, resolve disputes, enforce our agreements,
          maintain security, and comply with legal and regulatory obligations.
        </Clause>
        <Clause n="14.4">
          If you delete your account, we will delete or anonymise associated personal information in
          accordance with our account-deletion procedures, except where we are required or permitted by law
          to retain limited information for legal, regulatory, security, fraud-prevention,
          dispute-resolution, or backup purposes. Account-linked pass-through data is deleted or
          anonymised. Limited pseudonymous records used to keep a deleted account out of risk-zone
          calculations, and aggregate risk-zone data that no longer identifies you, may remain until they
          expire as described in section 14.6.
        </Clause>
        <Clause n="14.5">
          Completed trip summaries are generally retained for about 3 days on your device and on our
          servers, then deleted automatically. Circle members who can see your location may view the same
          3-day window when sharing is enabled. High-frequency trip-detection samples remain on your device
          for a short period (currently about 3 days) and are not uploaded. If you turn trip history off,
          or delete your account, we delete associated trip data in accordance with our deletion
          procedures.
        </Clause>
        <Clause n="14.6">In summary, we keep:</Clause>
        <BulletList
          items={[
            "Account, profile, profile photo, and circle data: while your account is active, then deleted when you delete your account.",
            "Live location and presence: only the latest position and status are kept, replaced as they update, and deleted with your account.",
            "Trip summaries: about 3 days, as described above.",
            "Pass-through contributions: detailed pass-through records and the records used to de-duplicate them are generally deleted after 14 days, and area-level daily totals, which do not identify you, after 90 days. Observations still waiting on your device are deleted if you turn pass-through contribution off.",
            "Risk-zone processing summaries: to calculate and check risk zones, we may keep server-only pseudonymous summaries of pass-through and report contributions, and limited records that keep deleted accounts out of the calculation, for up to about seven months after the most recent relevant activity. Aggregate cell and zone data that does not identify you may be kept for as long as it is needed to provide risk zones.",
            "Unsafe reports: kept so they can continue to inform community risk zones. When you delete your account, your user ID and username are removed from your reports, so they no longer identify you.",
            "Community Forums posts and comments: kept until you or a moderator delete them, or you delete your account. Where others have replied, a deleted post or comment is replaced with a “[deleted]” placeholder that holds none of your details. Reactions are deleted with your account.",
            "Community Forums location records: cities you were found in, 30 days each; suburb visit counts, up to 60 days; the approximate area of your last check, 24 hours; your current suburb and city, until your next check or until you delete your account.",
            "Community Forums blocks and Community Guidelines acceptance: until you unblock, or until you delete your account.",
            "Community Forums reports you make: 12 months from the last action on them, then deleted. If you delete your account sooner, your account ID is removed from them; the coded version stays until they are deleted so that past reports can still be weighed.",
            "Community Forums strike record: 12 months after your most recent strike, then deleted automatically, including after account deletion.",
            "Community Forums moderation records (reports about you or your content, moderation decisions, the review queue and the audit log, including content excerpts): 12 months from the last action on them, then deleted, including after the content or account is deleted.",
            "Support messages: in-app feedback is deleted when you delete your account, and support emails, including those sent through the form on our website, are kept for up to 12 months.",
            "App feedback: items marked fixed, won’t fix, or duplicate are deleted 12 months after that status is set. Open feedback is kept until it is resolved.",
            "Backups: we keep daily backups of our database for 7 days, so deleted data may remain in a backup for up to 7 days before it is removed.",
          ]}
        />
      </LegalCard>

      <LegalCard icon="manage_accounts" title="15. Your choices and rights">
        <p>Subject to applicable law, you may:</p>
        <Clause n="15.1">
          Update your profile, telephone number, or email address within the Dodge app, although
          verification may be required;
        </Clause>
        <Clause n="15.2">
          Control per-circle location-sharing and notification preferences for individual circles,
          including preferences relating to community risk-zone alerts;
        </Clause>
        <Clause n="15.3">
          Enable or disable your contribution of pass-through data under Settings → Safety Map Data.
          Turning it off stops new pass-through recording and deletes pass-through observations on your
          device that have not yet been uploaded. It does not turn off the risk-zone map, alerts, or circle
          sharing, and your unsafe reports still contribute to risk zones (see section 10.2A);
        </Clause>
        <Clause n="15.3A">
          Enable or disable trip history, and separately enable or disable sharing of trip history with
          circle members, under Settings → Safety Map Data;
        </Clause>
        <Clause n="15.4">
          Enable or disable community risk-zone map overlays and, where available, optional unpublished or
          testing zones within the app;
        </Clause>
        <Clause n="15.5">
          Enable, restrict, or disable location (including background location, &quot;Allow all the
          time&quot; on Android), motion or physical activity, camera, photo, and notification permissions
          through your device settings;
        </Clause>
        <Clause n="15.6">
          Delete your Dodge account through the app, which will initiate the removal or anonymisation of
          your profile and associated information in accordance with our deletion procedures; and
        </Clause>
        <Clause n="15.7">
          Contact us with questions or requests relating to your personal information, including requests
          for access, correction, deletion, or other rights available to you under applicable law.
        </Clause>
      </LegalCard>

      <LegalCard icon="delete" id="delete-account" title="15A. Deleting your account and data">
        <Clause n="15A.1">
          In the app (iPhone and Android): open Settings, choose Delete account, confirm your password, and
          select Permanently delete account. This deletes your profile and personal information, your
          membership in all circles, your profile picture, your location history, and your Community Forums
          posts, comments and reactions.
        </Clause>
        <Clause n="15A.2">
          On the web, without the app: email <SupportEmail /> from the email address on your account, or
          use the form on our <PolicyLink to="/support">Support page</PolicyLink>, with the subject
          &quot;Delete my account&quot;. We will verify that the request comes from the account holder and
          then delete the account and its data. You can find these instructions at
          https://dodgeapp.com/privacy#delete-account.
        </Clause>
        <Clause n="15A.3">
          You can also ask us to delete some of your data without deleting your account, for example your
          trip history or profile photo, by contacting us in the same way.
        </Clause>
        <Clause n="15A.4">
          Deleting your account in the app takes effect immediately. We complete deletion requests made on
          the web within 30 days of verifying them. Deleted data may remain in our backups for up to 7
          days.
        </Clause>
        <Clause n="15A.5">
          Some information may be kept after deletion, as described in section 14, for example where the
          law requires it, unsafe reports with your user ID and username removed, aggregated risk-zone
          data that no longer identifies you, or the limited pseudonymous records that keep a deleted
          account out of risk-zone calculations until they expire.
        </Clause>
        <Clause n="15A.6">
          Deleting your account also deletes your Community Forums data: your posts, comments and reactions,
          your blocks and other people&apos;s blocks of you, and your forum location records. Posts and
          comments that others have replied to are replaced with a &quot;[deleted]&quot; placeholder without
          your name, photo or text. Notifications already delivered to other users, which may show your
          username and the start of your comment, cannot be withdrawn. Your username becomes available for
          others to use. The strike record is kept for 12 months after your most recent strike, and the
          moderation records and the reports you made, with your account ID removed, described in section
          9A are kept for 12 months from the last action on them, then deleted, as set out in section 14.6.
        </Clause>
      </LegalCard>

      <LegalCard icon="schedule" title="16. Child data handling provisions">
        <Clause n="16.1">
          Dodge is not intended for use by children under the age of 13, and we do not knowingly collect or
          process personal information relating to children under 13.
        </Clause>
        <Clause n="16.2">
          If you are under 18, you must have parental or guardian consent to use Dodge. By providing
          consent, parents or guardians agree to:
        </Clause>
        <BulletList
          items={[
            "Supervise the child’s use of Dodge and ensure compliance with this Agreement, referenced documents, and applicable laws.",
            "Accept full responsibility and liability for the child’s compliance and use of the Services.",
            "Accept all disclaimers, waivers, and limitations of liability on both their own behalf and the child’s behalf.",
          ]}
        />
        <Clause n="16.3">
          For users located in the EU, if you are under 16 years old, parental or guardian consent must be
          verifiable in accordance with GDPR requirements, before you may use Dodge.
        </Clause>
        <Clause n="16.4">
          If you believe that a child under the age of 13 has provided us with personal information, please
          contact us promptly. We will investigate the matter and, where required by applicable law, take
          appropriate steps to delete the information.
        </Clause>
        <Clause n="16.5">
          Dodge is not designed for children. In Google Play, Dodge&apos;s target age group is 13 and over,
          and Dodge does not take part in Google Play&apos;s Designed for Families programme or Apple&apos;s
          Kids category.
        </Clause>
      </LegalCard>

      <LegalCard icon="lock" title="17. Security">
        <p>
          We implement reasonable technical and organisational safeguards designed to protect personal
          information, including encryption, secure infrastructure, access controls, and other appropriate
          security measures. Despite these safeguards, no electronic transmission or storage system can be
          guaranteed to be completely secure.
        </p>
      </LegalCard>

      <LegalCard icon="shield" title="18. Data breach notification">
        <Clause n="18.1">
          If we become aware of a personal-information security breach that is required to be notified
          under applicable law, we will take appropriate steps to assess, contain, investigate, and
          remediate the breach and will notify affected users, regulators, or other relevant parties within
          the timeframes and in the manner required by applicable law.
        </Clause>
        <Clause n="18.2">
          Where applicable, this may include the notification requirements under the GDPR and the
          Protection of Personal Information Act, 2013 (POPIA). We will not state a fixed notification
          period unless that period is applicable to the particular breach and required by the relevant
          law.
        </Clause>
      </LegalCard>

      <LegalCard icon="description" title="19. Changes to this Privacy Policy">
        <Clause n="19.1">
          We may update this Privacy Policy from time to time to reflect changes to Dodge, our processing
          activities, legal requirements, or other operational requirements. We will post the updated
          version in the Dodge app and/or on our website and will update the &quot;Last updated&quot; date
          accordingly.
        </Clause>
        <Clause n="19.2">
          Where required by applicable law, we will provide additional notice of material changes. Your
          continued use of Dodge after an updated Privacy Policy becomes effective will be subject to the
          updated policy.
        </Clause>
      </LegalCard>

      <LegalCard icon="description" title="20. Electronic acceptance of terms">
        <p>
          By selecting &quot;Accept,&quot; &quot;Agree,&quot; after reviewing the Privacy Policy, you
          acknowledge that:
        </p>
        <Clause n="20.1">You have read and understood the Privacy Policy.</Clause>
        <Clause n="20.2">You agree to be legally bound by the Privacy Policy.</Clause>
        <Clause n="20.3">
          You consent to the use of electronic records and communications in connection with Dodge, to the
          extent permitted by law.
        </Clause>
        <Clause n="20.4">
          You agree to comply with all applicable laws and regulations when using Dodge.
        </Clause>
        <p className="font-medium text-foreground">
          If you do not agree with the contents of this Privacy Policy, you must refrain from creating an
          account or using Dodge.
        </p>
      </LegalCard>

      <RelatedLegalCard current="privacy" />
      <LegalContactCard
        showInformationOfficer
        intro="For privacy questions or requests, we would like to hear from you."
      />
    </LegalPageShell>
  );
}
