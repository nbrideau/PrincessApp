# Email: 511 NB camera and data reuse

**To:** NB Department of Transportation and Infrastructure / 511 New Brunswick. Use the contact address on the [511 NB](https://511.gnb.ca) site or the [GNB Transportation and Infrastructure](https://www.gnb.ca) page.
**Subject:** Permission to show the Gondola Point Ferry camera in a free community ferry app

---

Hello,

I run a small, free web app called **Princess Ferry Planner** (https://princess-ferry-planner.netlify.app). It was made by a family member for friends and neighbours on and around the Kingston Peninsula. Using the published schedule, it tells people whether they can make the next Peninsula Princess sailing from where they are, or whether going around by the Gondola Point ferry would be faster. It isn't commercial: there are no ads, no fees and no data collection. The app already says it's unofficial and points people to 511 for current conditions.

I'd like to add two features using 511 NB information, and I'd like to confirm that this is acceptable before doing so:

1. **The Gondola Point Ferry camera (camera site 57).** When someone taps a "See the line" button, the app would show the current still image from the 511 camera, linked directly from 511.gnb.ca, so people can check the line before choosing that route. The image would load only when someone taps the button. It wouldn't be stored, edited or re-hosted, and it would be credited "Image: 511 New Brunswick" with a link back to 511.

2. **Ferry terminal status.** The app would show the current status of the Peninsula Princess and Gondola Point ferries from the 511 developer API (the `ferryterminals` endpoint). It would use a registered developer key, check at most once every few minutes, and share one cached result between all users, well within the posted rate limit.

Could you let me know:

- Whether showing the camera image and ferry status this way is permitted.
- Any attribution wording, terms of use, or caching or refresh limits we should follow.
- Whether 511 reports when Gondola Point is running only **one boat**. That's the situation that causes the longest lines, and it would help people most.

I'm happy to make any changes you'd like, or to leave these features out if they aren't appropriate. Thank you for running 511. It's a great service.

Kind regards,
[Your name]
[Optional: phone, or the app's reply-only email address]

---

*Notes before sending:*

- *Send it from the app's separate reply address if you have one, to keep your personal email private.*
- *A French version is optional, but GNB serves both languages, so it's a nice touch if you want one.*
