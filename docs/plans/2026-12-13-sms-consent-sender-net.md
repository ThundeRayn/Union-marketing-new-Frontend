# 2026-12-13 — SMS consent update for Sender.net review

## Client request (original message, verbatim)

> Hi 诗容，麻烦你帮我修改一下 Union Marketing 的网站。我们现在正在申请 Sender.net 的 SMS 短信营销功能，审核需要对网站做以下调整。
>
> 1. 修改以下两个页面：
>
> * Homepage – Get In Touch
> * Broker Portal – Registration
>
> 2. 将 SMS 的勾选框改为 Optional（非必选），默认不勾选。 即使客户不勾选，也可以正常提交表格或注册账户。
>
> 3. 将目前的 SMS Champion 改为 Union Marketing Realty Inc.，并将短信授权内容替换成以下英文：
>
> I agree to receive recurring marketing texts from Union Marketing Realty Inc. about new home releases, open houses and broker events at the mobile number provided. Up to 4 marketing messages per month. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is optional and is not a condition of purchase, registration or inquiry. See our SMS Terms and Conditions and Privacy Policy.
>
> 请保留最后两个可点击的链接。

## What we changed

| File | Change |
|------|--------|
| `src/blocks/ContactUs.tsx` (Homepage – Get In Touch) | Removed `required` from the SMS checkbox (it starts unticked). Replaced the consent text with the client's wording. Added a "SMS Terms and Conditions" link (`/terms`) next to the existing "Privacy Policy" link (`/privacy`). |
| `src/pages/BrokerPortalLogin.tsx` (Broker Portal – Registration) | Same checkbox and text changes as above. Also removed the submit check that showed "You must agree to receive SMS messages." and blocked registration. |
| `src/pages/PrivacyPolicy.tsx` | Opening line changed from "SMS Champion / UNION MARKETING REALTY INC." to "UNION MARKETING REALTY INC.", so the business name matches the forms during review. The client didn't ask for this one. |

The "I agree to the Terms and Conditions" checkbox is unchanged and still required.

## Open item

Neither form sends the SMS choice to the backend. The contact form leaves it out of what it submits, and the sign-up request doesn't include it, so nothing records who opted in. If Sender.net asks for proof of consent, the backend needs to store the choice with a timestamp. Not done yet; waiting for the client to decide.

## Message to client (Chinese)

> 您好！Union Marketing 网站已按 Sender.net 的审核要求修改完成：
>
> 1. **Homepage – Get In Touch** 表格和 **Broker Portal – Registration** 注册页面都已修改。
> 2. SMS 短信勾选框已改为**非必选**，默认不勾选。客户不勾选也可以正常提交表格或注册账户。
> 3. 短信授权内容已替换成您提供的英文，公司名称已从 SMS Champion 改为 **Union Marketing Realty Inc.**。最后的 **SMS Terms and Conditions** 和 **Privacy Policy** 两个链接都可以点击。
>
> 另外，Privacy Policy 页面开头原本写着 "SMS Champion / UNION MARKETING REALTY INC."，我也一并去掉了 SMS Champion，让公司名称在整个网站保持一致，方便审核。
>
> 还有一点想跟您确认：目前网站不会保存客户是否勾选了短信授权。如果 Sender.net 审核时需要提供客户同意接收短信的记录，我可以再加上这个功能，请告诉我是否需要。
