// Generated from github.com/Josebert2001/payguard (src/seed_data.py, data/handmade_all.csv).
// Re-run tools/export_knowledge.py instead of editing by hand.
export const PLAYBOOKS = [
 {
  "title": "PayPal 'Friends & Family' to dodge buyer protection",
  "category": "payment_method",
  "severity": 5,
  "description": "Seller insists the buyer sends money using PayPal Friends and Family or as a gift, claiming it avoids fees. Friends and Family payments are not covered by Purchase Protection, so the buyer cannot dispute when the item never arrives.",
  "red_flags": "send as friends and family; avoid fees; don't choose goods and services; personal payment",
  "advice": "Only pay sellers with PayPal Goods & Services; refuse Friends & Family for purchases.",
  "region": "GLOBAL"
 },
 {
  "title": "Fake 'payment pending' e-mail from PayPal",
  "category": "fake_alert",
  "severity": 5,
  "description": "A 'buyer' sends a fake PayPal e-mail saying funds are on hold until the seller ships the item or sends a tracking number or pays a release fee. PayPal never holds money pending shipment this way.",
  "red_flags": "payment pending; funds on hold; send tracking number to release; check your spam for confirmation",
  "advice": "Log in to PayPal directly - if the money is not in your balance, it was not paid.",
  "region": "GLOBAL"
 },
 {
  "title": "Overpayment and refund-the-difference",
  "category": "overpayment",
  "severity": 5,
  "description": "Buyer 'accidentally' pays more than the price, then asks the seller to refund the extra by bank transfer or gift card. The original payment is fraudulent and is later reversed.",
  "red_flags": "overpaid by mistake; refund the balance; send the extra to my agent",
  "advice": "Never refund an 'overpayment' outside the original payment channel. Refund the whole payment through PayPal instead.",
  "region": "GLOBAL"
 },
 {
  "title": "Gift card payment demand",
  "category": "gift_card",
  "severity": 5,
  "description": "Seller, landlord, 'tax officer' or romance contact asks for payment in iTunes, Steam, Google Play or Amazon gift cards and requests photos of the card codes.",
  "red_flags": "buy gift cards; scratch and send the code; itunes card; steam card",
  "advice": "Gift cards are for gifts. Anyone demanding payment in gift cards is a scammer.",
  "region": "GLOBAL"
 },
 {
  "title": "Instagram vendor - pay first, then blocked",
  "category": "off_platform",
  "severity": 4,
  "description": "Social-media vendor with cheap phones, sneakers or wigs demands full payment by direct bank transfer before delivery, refuses pay-on-delivery or escrow, then blocks the buyer after payment.",
  "red_flags": "transfer first; no pay on delivery; only few left; DM for price; direct transfer only",
  "advice": "Use pay-on-delivery, escrow or PayPal Goods & Services with a vendor you have not bought from before.",
  "region": "NG"
 },
 {
  "title": "Fake bank-alert / transfer screenshot",
  "category": "fake_alert",
  "severity": 4,
  "description": "Buyer shows a fake debit SMS, a generated transfer receipt or a screenshot and claims the money will reflect soon due to network delay, then leaves with goods.",
  "red_flags": "screenshot of transfer; network delay; it will reflect; bank alert",
  "advice": "Confirm credit in your own banking app before releasing goods. Screenshots are not payment.",
  "region": "NG"
 },
 {
  "title": "OTP / BVN 'account upgrade' call",
  "category": "phishing",
  "severity": 5,
  "description": "Caller pretends to be from the bank, CBN or a fintech and says the account or BVN will be blocked unless the user reads out the OTP, card PIN or BVN to 'update' it.",
  "red_flags": "your BVN will be blocked; read the OTP; account upgrade; card PIN",
  "advice": "Banks never ask for OTP, PIN or BVN on a call. Hang up and call the number on your card.",
  "region": "NG"
 },
 {
  "title": "PayPal account 'limited' phishing link",
  "category": "phishing",
  "severity": 5,
  "description": "E-mail or SMS claims the PayPal account is limited or has unusual activity and links to a look-alike login page that steals the password and 2FA code.",
  "red_flags": "your account has been limited; verify your account; unusual login; click here within 24 hours",
  "advice": "Open the PayPal app or type paypal.com yourself. Never log in from a link in a message.",
  "region": "GLOBAL"
 },
 {
  "title": "Job offer with registration or training fee",
  "category": "advance_fee",
  "severity": 4,
  "description": "Remote job or 'data entry' role offered via WhatsApp or Telegram with high pay, but the applicant must first pay a registration, training kit or onboarding fee.",
  "red_flags": "registration fee; training fee; guaranteed job; pay to start; work from home earn daily",
  "advice": "Real employers do not charge applicants. Do not pay to get a job.",
  "region": "NG"
 },
 {
  "title": "Customs / delivery clearance fee",
  "category": "advance_fee",
  "severity": 4,
  "description": "Message claims a parcel or gift is held at customs or by the courier and needs a clearance or redelivery fee paid through a link or to a personal account.",
  "red_flags": "parcel held at customs; clearance fee; redelivery fee; pay to release package",
  "advice": "Check tracking only on the courier's official site. Couriers do not collect fees into personal accounts.",
  "region": "GLOBAL"
 },
 {
  "title": "Crypto investment doubling",
  "category": "crypto",
  "severity": 5,
  "description": "Account manager promises guaranteed daily returns or to double the money, asks for deposits in USDT, BTC or via Binance Pay, then demands withdrawal fees.",
  "red_flags": "guaranteed returns; double your money; pay in usdt; withdrawal fee; account manager",
  "advice": "Guaranteed returns do not exist. Never send crypto to an 'account manager'.",
  "region": "GLOBAL"
 },
 {
  "title": "Romance contact needs money urgently",
  "category": "pressure",
  "severity": 4,
  "description": "Online partner never met in person suddenly needs money for a hospital bill, flight ticket or to release a package, often asking for gift cards, crypto or Friends & Family transfers.",
  "red_flags": "emergency; hospital bill; stranded; I will pay you back; don't tell anyone",
  "advice": "Never send money to someone you have not met in person, however urgent the story.",
  "region": "GLOBAL"
 },
 {
  "title": "Fake marketplace escrow website",
  "category": "impersonation",
  "severity": 5,
  "description": "Seller suggests an 'escrow service' website that looks official. The site is controlled by the scammer and the money is gone.",
  "red_flags": "use this escrow site; secure escrow link; I will send you the escrow link",
  "advice": "Only use escrow services you find yourself and that are well known.",
  "region": "GLOBAL"
 },
 {
  "title": "Rental apartment deposit before viewing",
  "category": "advance_fee",
  "severity": 4,
  "description": "Agent or 'landlord' advertises a cheap apartment, cannot show it in person, and asks for inspection, agency or caution fee before viewing.",
  "red_flags": "inspection fee; agency fee before viewing; landlord abroad; many people want it",
  "advice": "Never pay before you inspect the property and verify the agent and landlord.",
  "region": "NG"
 },
 {
  "title": "Tech support remote access",
  "category": "tech_support",
  "severity": 5,
  "description": "Fake support agent from PayPal, Microsoft or a bank says the device is hacked and asks the user to install AnyDesk or TeamViewer, then moves money.",
  "red_flags": "install anydesk; teamviewer; your computer is hacked; refund via remote access",
  "advice": "Never install remote-access apps for an unsolicited caller.",
  "region": "GLOBAL"
 },
 {
  "title": "Too-cheap electronics pre-order",
  "category": "too_good",
  "severity": 3,
  "description": "Latest phones, consoles or laptops offered at 50-70% below market, pre-order only, payment upfront.",
  "red_flags": "brand new half price; pre-order; limited stock; 70% off",
  "advice": "If the price is far below market, assume it is a scam and verify the seller.",
  "region": "GLOBAL"
 },
 {
  "title": "Unclaimed prize / lottery winning",
  "category": "advance_fee",
  "severity": 4,
  "description": "Message says you won a promo, lottery or grant and must pay a processing or transfer fee to claim it.",
  "red_flags": "you have won; claim your prize; processing fee; grant approved",
  "advice": "You cannot win a lottery you did not enter. Never pay to collect a prize.",
  "region": "GLOBAL"
 },
 {
  "title": "POS reversal / wrong transfer refund",
  "category": "overpayment",
  "severity": 4,
  "description": "Someone claims they mistakenly sent money to your account, pressures you to send it back, while the original credit was a reversible or fake transaction.",
  "red_flags": "mistakenly sent; please reverse; send it back to this other account",
  "advice": "Let your bank handle reversals. Never send 'returned' money to a different account.",
  "region": "NG"
 },
 {
  "title": "Freelancer client sends fake cheque/overpayment",
  "category": "overpayment",
  "severity": 4,
  "description": "New client pays a freelancer more than invoiced and asks them to forward the surplus to a 'vendor' or 'designer'.",
  "red_flags": "forward the rest to my vendor; paid extra for equipment",
  "advice": "Never forward funds from a client to third parties.",
  "region": "GLOBAL"
 },
 {
  "title": "Look-alike brand domain",
  "category": "impersonation",
  "severity": 5,
  "description": "Link uses a domain that imitates a brand (paypa1, pay-pal-secure, amaz0n) to steal logins or card details.",
  "red_flags": "misspelt brand domain; secure-login; verify page",
  "advice": "Check the address bar carefully. Type the official address yourself.",
  "region": "GLOBAL"
 },
 {
  "title": "Ticket resale scam",
  "category": "payment_method",
  "severity": 3,
  "description": "Seller offers sold-out concert or match tickets, demands Friends & Family or bank transfer and sends fake or duplicate tickets.",
  "red_flags": "sold out tickets; friends and family only; I'll send pdf ticket",
  "advice": "Buy tickets from official resale platforms only.",
  "region": "GLOBAL"
 },
 {
  "title": "Pet / puppy deposit scam",
  "category": "advance_fee",
  "severity": 3,
  "description": "Puppy advertised cheaply; after a deposit, the seller demands shipping, vaccination and insurance fees.",
  "red_flags": "pet shipping fee; vaccination fee; crate fee",
  "advice": "Visit the animal in person before paying anything.",
  "region": "GLOBAL"
 },
 {
  "title": "Loan app upfront fee",
  "category": "advance_fee",
  "severity": 4,
  "description": "Unregistered loan app or agent promises instant loans but requires an 'insurance', 'activation' or 'processing' fee first.",
  "red_flags": "loan approved; pay activation fee; insurance fee before disbursement",
  "advice": "Licensed lenders deduct fees from the loan; they never ask you to pay first.",
  "region": "NG"
 },
 {
  "title": "Delivery driver 'collect extra charge'",
  "category": "advance_fee",
  "severity": 3,
  "description": "Fake dispatch rider calls saying the package requires an extra delivery or waybill charge to a personal account.",
  "red_flags": "waybill fee; dispatch charge; pay to rider account",
  "advice": "Confirm delivery charges with the store directly, not the caller.",
  "region": "NG"
 }
];

export const EXAMPLES = [
 {
  "label": "bank_phishing",
  "text": "Dear customer, your account has been restricted. Verify your BVN and ATM PIN now at bit.ly/verify-acct to avoid closure."
 },
 {
  "label": "bank_phishing",
  "text": "ALERT: N150,000 debit attempt on your account. If not you, click http://secure-bank-ng.co/block to cancel."
 },
 {
  "label": "bank_phishing",
  "text": "Your NIN-BVN linkage is incomplete. Update within 24hrs or your account will be frozen. Reply with your BVN."
 },
 {
  "label": "bank_phishing",
  "text": "Oga, bank don block your account. Send your BVN and OTP make we unlock am sharp sharp."
 },
 {
  "label": "fake_job",
  "text": "Congratulations! You are selected for a remote data entry job, N250,000/week. Pay N5,000 registration fee to start."
 },
 {
  "label": "fake_job",
  "text": "Oil company recruitment 2026. No experience needed. Send N10,000 for medical and uniform to secure your slot."
 },
 {
  "label": "fake_job",
  "text": "Dem dey hire pipo for abroad, na N500k monthly. Just pay N15k for processing, we go send your visa."
 },
 {
  "label": "loan_scam",
  "text": "Instant loan up to N500,000, no BVN, no collateral. Pay N10,000 insurance fee first and get funds in 5 mins."
 },
 {
  "label": "loan_scam",
  "text": "Your loan has been approved! Send N7,500 processing fee to account 0123456789 to receive your funds."
 },
 {
  "label": "loan_scam",
  "text": "You don qualify for N300k loan. Abeg send N5k first make we process am."
 },
 {
  "label": "prize_scam",
  "text": "You have won N2,000,000 in the Mega Promo! Call 0803XXXXXXX to claim. Do not tell anyone."
 },
 {
  "label": "prize_scam",
  "text": "Congratulations! Your number was picked in the weekly draw. Pay N3,000 delivery fee to receive your iPhone."
 },
 {
  "label": "prize_scam",
  "text": "Na you win o! N1m don enter. Send your name and account number make we pay you."
 },
 {
  "label": "investment_scam",
  "text": "Double your money in 7 days! Invest N20,000 and receive N40,000. Join our crypto group today."
 },
 {
  "label": "investment_scam",
  "text": "Forex signals guaranteed 300% profit weekly. Deposit now, withdraw anytime, 100% legit."
 },
 {
  "label": "investment_scam",
  "text": "Put N50k, collect N100k after one week. No wahala, na real business. Many people don collect."
 },
 {
  "label": "other_scam",
  "text": "This is the Customs office. Your parcel is held. Pay N25,000 clearance fee to release it."
 },
 {
  "label": "other_scam",
  "text": "Hello dear, I am a widow with $5.5M inheritance and need a trusted partner abroad. Reply for details."
 },
 {
  "label": "other_scam",
  "text": "Your electricity token is about to expire. Click link to update meter details and avoid disconnection."
 },
 {
  "label": "other_scam",
  "text": "Hi mum, I lost my phone, this is my new number. Please send N30,000 urgently, I'll explain later."
 },
 {
  "label": "safe",
  "text": "Your OTP is 482913. It expires in 5 minutes. Do not share this code with anyone."
 },
 {
  "label": "safe",
  "text": "Hi, are we still meeting at 4pm for the study group session?"
 },
 {
  "label": "safe",
  "text": "Credit alert: N5,000.00 received from Chidi. Balance: N12,340.50."
 },
 {
  "label": "safe",
  "text": "I don reach school o, which hall una dey?"
 },
 {
  "label": "safe",
  "text": "Reminder: your CSC 221 assignment is due Friday at 11:59pm. Submit on the portal."
 },
 {
  "label": "investment_scam",
  "text": "This is a real and legit platform that gives you 100% payback of your investment without doubt of losing your hard earned money. Remember it's only a trial that can convince you better. GENUINE & TRUSTED, VERY REAL, VERY RELIABLE & SAFE"
 },
 {
  "label": "investment_scam",
  "text": "Pay 40k to unlock your withdrawal, then your full money will be released."
 },
 {
  "label": "safe",
  "text": "Debit Amt:NGN10,026.88 Acc:012******345 Desc:NIP transfer Time:31/05/2024"
 },
 {
  "label": "bank_phishing",
  "text": "GTBank: Your account will be deactivated today due to incomplete KYC. Update now: gtb-kyc-update.com/ng"
 },
 {
  "label": "bank_phishing",
  "text": "Dear customer, a login from a new device was detected. Confirm your identity by sending your card number and CVV to 08031234567."
 },
 {
  "label": "bank_phishing",
  "text": "Access Bank: Your BVN has been suspended. Click http://accessbank-bvn.online to reactivate within 12 hours."
 },
 {
  "label": "bank_phishing",
  "text": "Your Opay wallet is on hold. Share the 6-digit code we just sent you to restore access."
 },
 {
  "label": "bank_phishing",
  "text": "Customer, your ATM card don expire. Send your card details and PIN make we renew am for you today."
 },
 {
  "label": "bank_phishing",
  "text": "CBN notice: all accounts must be re-verified before Friday. Send your account number, BVN and OTP to continue banking."
 },
 {
  "label": "bank_phishing",
  "text": "Abeg your bank don flag your account for fraud o. Click this link quick quick and enter your PIN to unblock am."
 },
 {
  "label": "bank_phishing",
  "text": "Zenith Bank alert: N89,500 transfer pending. If you did not authorise this, call 09012345678 and give your OTP to cancel."
 },
 {
  "label": "fake_job",
  "text": "URGENT HIRING: Customer care agents needed at Dangote Group. Salary N180,000. Pay N7,000 for ID card and training to be confirmed."
 },
 {
  "label": "fake_job",
  "text": "You have been shortlisted for a NNPC internship. Send N12,500 acceptance fee to account 3012345678 before Monday."
 },
 {
  "label": "fake_job",
  "text": "Work from home and earn N20,000 daily by liking and sharing posts. Pay N3,000 to activate your account."
 },
 {
  "label": "fake_job",
  "text": "Canada work visa and job offer ready for you. Pay N350,000 processing fee and fly in 30 days. No interview needed."
 },
 {
  "label": "fake_job",
  "text": "Dem dey recruit for Shell, no experience, no certificate. Just send N8k for form make we put your name."
 },
 {
  "label": "fake_job",
  "text": "Congratulations, your CV don pass screening. Pay N5,500 for interview slot, job na N300k monthly."
 },
 {
  "label": "fake_job",
  "text": "Bank recruitment 2026! Send N6,000 for aptitude test pass and get guaranteed employment letter in 48 hours."
 },
 {
  "label": "fake_job",
  "text": "Amazon is hiring part-time reviewers in Nigeria. Earn $50 per product. Send your BVN and N4,000 registration fee to start."
 },
 {
  "label": "loan_scam",
  "text": "Get N1,000,000 loan today with no credit check. Pay N15,000 upfront for approval. Funds in 30 minutes."
 },
 {
  "label": "loan_scam",
  "text": "FastCash Loan: Your N200,000 loan is approved. To receive it, send N9,800 for loan insurance to 2098765432."
 },
 {
  "label": "loan_scam",
  "text": "Your loan application has been processed. Pay N4,500 stamp duty first, then your N150,000 will drop instantly."
 },
 {
  "label": "loan_scam",
  "text": "Need money urgent? We give loans without BVN or guarantor. Send N6,000 verification fee on WhatsApp 08091234567."
 },
 {
  "label": "loan_scam",
  "text": "Abeg, your N250k loan don ready. Just pay N12k clearance make e enter your account."
 },
 {
  "label": "loan_scam",
  "text": "Loan wey you apply for don approve o! Send N3k first for processing and we go credit you inside 10 minutes."
 },
 {
  "label": "loan_scam",
  "text": "Government empowerment loan N500,000 interest free. Register with N5,000 and your BVN to qualify."
 },
 {
  "label": "loan_scam",
  "text": "We noticed you missed a repayment. Send N20,000 to this personal account today or we will call all your contacts and post your photo online."
 },
 {
  "label": "prize_scam",
  "text": "MTN Promo: You've won N5,000,000 in the end of year draw. To claim, send N5,500 for tax and processing."
 },
 {
  "label": "prize_scam",
  "text": "Congratulations! You are today's lucky winner of a Toyota Camry. Contact Mr Okafor on 08123456789 and pay N30,000 delivery fee."
 },
 {
  "label": "prize_scam",
  "text": "Your WhatsApp number won $100,000 in the Coca-Cola Anniversary Lottery. Reply with your full name, address and bank details."
 },
 {
  "label": "prize_scam",
  "text": "Glo Wonder Promo! Your line was selected. Send recharge card PIN worth N5,000 to receive your N1,000,000 prize."
 },
 {
  "label": "prize_scam",
  "text": "Oga you don win iPhone 15 for our giveaway o. Pay N4,500 for shipping and we go send am tomorrow."
 },
 {
  "label": "prize_scam",
  "text": "Na your lucky day! You win N2m for Betking promo. Send your account number and N2,000 for validation."
 },
 {
  "label": "prize_scam",
  "text": "You have won a free scholarship to study in UK. Pay N25,000 admin fee within 48 hours to secure it."
 },
 {
  "label": "prize_scam",
  "text": "Facebook Lottery Board: your email won £850,000. Send your passport photo and N20,000 fee to claim."
 },
 {
  "label": "investment_scam",
  "text": "Invest N10,000 today and get N100,000 in 14 days. Guaranteed returns. Over 5,000 satisfied investors. Join our WhatsApp group."
 },
 {
  "label": "investment_scam",
  "text": "CBEX crypto mining platform: deposit N50,000 and earn 15% daily. Withdraw anytime. Limited slots left."
 },
 {
  "label": "investment_scam",
  "text": "Our trading bot makes 40% weekly profit with zero risk. Send USDT to the wallet below to start earning."
 },
 {
  "label": "investment_scam",
  "text": "Doubling business: send N20k, receive N60k in 24 hours. Screenshots of payment proof attached. Don't miss out."
 },
 {
  "label": "investment_scam",
  "text": "Abeg join our investment, you put N30k na N90k you go collect after 3 days. Many people don collect already."
 },
 {
  "label": "investment_scam",
  "text": "This na legit business o. Put your money, e go double inside one week, we no dey cheat person."
 },
 {
  "label": "investment_scam",
  "text": "Your withdrawal is ready but you must pay 20% tax first. Send N40,000 to unlock your N200,000 profit."
 },
 {
  "label": "investment_scam",
  "text": "Real estate flip: invest N500,000 and receive N1.5m in 30 days. Guaranteed by our CEO. Pay into this personal account to secure your slot."
 },
 {
  "label": "other_scam",
  "text": "Dear beneficiary, I am Barrister Williams. A client left $8.2M and you are the next of kin. Send your details to claim."
 },
 {
  "label": "other_scam",
  "text": "NEPA: Your meter will be disconnected today. Pay N15,000 to avoid disconnection to account 1234567890."
 },
 {
  "label": "other_scam",
  "text": "Hello, I am stuck at the airport and my card is blocked. Please transfer N50,000 now, I will refund you tonight."
 },
 {
  "label": "other_scam",
  "text": "Your DHL parcel from UK is held at the airport. Pay N18,000 customs duty to release it today."
 },
 {
  "label": "other_scam",
  "text": "Daddy, I'm in trouble and need N100,000 urgently. Don't call, just send to this account now."
 },
 {
  "label": "other_scam",
  "text": "Dear friend, I am a soldier in Syria with $4M I need to move out. I will give you 30% if you help me. Reply privately."
 },
 {
  "label": "other_scam",
  "text": "Hello I'm a lonely lady looking for a serious man. Add me on WhatsApp and I will show you my pictures. Please send airtime first."
 },
 {
  "label": "other_scam",
  "text": "Your SIM will be blocked in 24 hours. Click this link to link your NIN: nin-link-ng.com/update"
 },
 {
  "label": "safe",
  "text": "Credit Alert! Amt: NGN25,000.00 Acc: 012*****34 Desc: Transfer from ADA OKON Bal: NGN41,200.50 Date: 02/10/2026"
 },
 {
  "label": "safe",
  "text": "GTBank: Your OTP for transaction is 394821. Valid for 5 minutes. GTBank will never ask you for your OTP or PIN."
 },
 {
  "label": "safe",
  "text": "Your NEPA unit purchase of N5,000 was successful. Token: 1234-5678-9012-3456-7890. Units: 38.2kWh."
 },
 {
  "label": "safe",
  "text": "Hi, your Jumia order #23847 has been shipped and will be delivered tomorrow. Track it in the app."
 },
 {
  "label": "safe",
  "text": "Abeg, I wan send you money for the book. Wetin be your account number?"
 },
 {
  "label": "safe",
  "text": "Reminder: lecture for CSC 301 starts at 8am tomorrow in LT2. Please come with your laptop."
 },
 {
  "label": "safe",
  "text": "Your MTN data subscription of 2GB has been renewed for N500. Valid till 03/11/2026. Dial *131# to check balance."
 },
 {
  "label": "safe",
  "text": "Hello, this is the HOD's office. Kindly submit your project proposal before Friday."
 },
 {
  "label": "safe",
  "text": "Debit Amt:NGN150.00 Acc:012******345 Desc:112ABCD2612345xY/FGN Stamp Duty for 3 txns 27/09--03/10/26 Date:03/10/2026"
 },
 {
  "label": "safe",
  "text": "Oga, I don send the money. Check your account, e don enter."
 },
 {
  "label": "safe",
  "text": "Happy birthday Chidi! Wishing you a great year ahead. Let's celebrate this weekend."
 },
 {
  "label": "safe",
  "text": "Your Opay transfer of N1,000.00 to your friend was successful. Ref: 240531..."
 },
 {
  "label": "safe",
  "text": "Debit Amt:NGN2,000.00 Acc:012******345 Desc:112EFGH2612346aB/MOBILE TRF TO MMF/ /JOHN DOE Date:03/10/2026"
 },
 {
  "label": "safe",
  "text": "Don't Miss Out! Grab your N100 FREE airtime now! Only 24h left. Grab here: https://opayapp.onelink.me/xxxx/xxxxxxx"
 }
];
