function Footer() {
    const footerlists = ["Shop and Learn", "Account", "Apple Wallet", "Entertainment", "Apple Store", "For Business", "For Education", "For Healthcare", "Apple Values", "About Apple"]
    return (
        <footer className="bg-[#F5F5F7]">
            <div className="md:container mx-auto p-1">
                <div className="text-[16px] md:text-[20px] text-gray-600 mt-6">
                    <p>
                        ◊No Cost EMI is available with the purchase of an eligible product made using qualifying cards on 3-, 6-, 9- or 12-month tenures from most leading card issuers. Eligible AirPods, HomePod and Beats products are available with No Cost EMI on 3- and 6-month tenures only. Monthly pricing is rounded to the nearest rupee. Exact pricing will be provided by your card issuer, subject to your card issuer’s terms and conditions. Minimum order spend applies as per your card issuer’s threshold. No Cost EMI is not available to business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Card eligibility is subject to terms and conditions between you and your card issuer. Offer may be revised or withdrawn at any time without any prior notice. Terms apply.<br></br><br></br>
                        Representative example:
                        <br></br><br></br>
                        A purchase of ₹79900.00 repaid over 12 months with an interest rate of 15.99% p.a. and No Cost EMI savings of ₹6514.00 requires monthly payments of ₹6658.00. Total amount payable: ₹79900.00.<br></br><br></br>
                        ‡Instant cashback is available with the purchase of an eligible product with qualifying American Express, Axis Bank and ICICI Bank cards only. Minimum transaction value of ₹10001.00 applies. Click here to see instant cashback amounts and eligible devices. Instant cashback is available for up to two orders per rolling 90-day period with an eligible card. Card eligibility is subject to terms and conditions between you and your card issuer. Total transaction value is calculated after any trade-in credit or eligible discount is applied. Any subsequent order adjustment(s) or cancellation(s) may result in instant cashback being recalculated, and any refund may be adjusted to account for instant cashback clawback; this may result in no refund being made to you. Offer may be revised or withdrawn at any time without any prior notice. Additional terms apply. Instant cashback is not available to Business customers and cannot be combined with Apple Store for Education or Corporate Employee Purchase Plan pricing. Multiple separate orders cannot be combined for instant cashback.<br></br><br></br>
                        *Apple Education Pricing is available to current and newly accepted college students and their parents, as well as teachers and staff at all levels. For more information, visit apple.com/in-edu/store.<br></br><br></br>
                        1. Qualified Purchasers can receive Promotion Savings when they purchase an eligible Mac or iPad with their choice of a Promotion Product at a Qualifying Location. Customers will be charged for all items in their cart, including the Promotion Product. Only one Promotion Product can be obtained per eligible Mac or iPad per Qualified Purchaser. The offer is subject to availability, while supplies last. View full terms and conditions of offer here.
                        <br></br><br></br>
                        2. Available in two models: AirPods 4 and AirPods 4 with Active Noise Cancellation.<br></br><br></br>
                        Apple Intelligence is available in beta on all iPhone 16 models, iPhone 15 Pro, iPhone 15 Pro Max, iPad mini (A17 Pro), and iPad and Mac models with M1 and later, with Siri and device language set to the same supported language, as part of an iOS 18, iPadOS 18 and macOS Sequoia software update. Supported languages include English, French, German, Italian, Portuguese (Brazil), Spanish, Japanese, Korean and Chinese (Simplified). More languages are coming over the course of the year, including Vietnamese. Some features may not be available in all regions or languages.<br></br><br></br>
                        A subscription is required for Apple TV+.<br></br><br></br>
                        Features are subject to change. Some features, applications and services may not be available in all regions or all languages.<br></br><br></br>
                    </p>
                </div>
                <div className="w-full border-b-2 border-gray-300"></div>
                {
                    footerlists.map((item) => (
                        <div>
                            <div className="flex justify-between items-center p-2 text-gray-700">
                                <p className="font-medium text-xl ">{item}</p>
                                <p className="text-xl font-medium cursor-pointer">v</p>
                            </div>
                            <div className="w-full border-b-2 mt-1 border-gray-300"></div>
                        </div>
                    ))
                }
                <p className="text-xl text-gray-700 mt-2">More ways to find shop: <a className="text-blue-700 underline" href="#">Find an apple store</a> or<a className="text-blue-700 underline" href="#"> Other retailer near you.</a></p>
                 <div className="w-full border-b-2 mt-5 border-gray-300"></div>
                 <p className="text-gray-700 text-xl mt-5">Copyright &copy; Apple Inc. All Rights Reserved.</p>
            </div>

        </footer>
    )
}
export default Footer;