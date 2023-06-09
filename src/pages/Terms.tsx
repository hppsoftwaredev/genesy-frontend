const Faq = () => {
  return (
    <div className="max-w-[1024px] mx-auto py-4 sm:px-8 lg:px-0">
      <div className="text-[26px] text-center py-4">Terms and Conditions</div>

      <div>
        These terms and conditions ("Terms") govern the use of the NFT
        marketplace ("Platform"). By accessing or using the Platform, you agree
        to comply with these Terms:
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">1. Definitions</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            "NFT" refers to a non-fungible token, a unique digital asset stored
            on a blockchain.
          </li>
          <li className="list-disc">
            "Buyer" refers to a user who purchases an NFT through the Platform.
          </li>
          <li className="list-disc">
            "Seller" refers to a user who lists an NFT for sale on the Platform.
          </li>
          <li className="list-disc">
            "Platform" refers to the NFT marketplace.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">2. User Responsibilities</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            Users are responsible for providing accurate and up-to-date
            information when using the Platform.
          </li>
          <li className="list-disc">
            Users must comply with all applicable laws and regulations.
          </li>
          <li className="list-disc">
            Users must not engage in fraudulent, deceptive, or illegal
            activities on the Platform.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">3. NFT Listings and Transactions</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            Sellers may list NFTs for sale on the Platform, subject to any
            requirements or restrictions imposed by the Platform.
          </li>
          <li className="list-disc">
            Buyers may purchase NFTs listed on the Platform by following the
            designated purchase process.
          </li>
          <li className="list-disc">
            Sellers and Buyers agree to fulfill their respective obligations
            regarding payment, delivery, and transfer of ownership as specified
            on the Platform.
          </li>
          <li className="list-disc">
            The Platform may charge transaction fees or other fees related to
            the use of its services.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">
          4. Ownership and Intellectual Property
        </div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            Ownership of an NFT is transferred from the Seller to the Buyer upon
            successful completion of a transaction.
          </li>
          <li className="list-disc">
            Sellers represent and warrant that they have the necessary rights
            and permissions to sell the NFTs they list on the Platform.
          </li>
          <li className="list-disc">
            Users must not engage in copyright infringement or any other
            violation of intellectual property rights.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">5. Platform Usage</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            Users must not access the Platform using unauthorized methods or
            engage in any activities that may harm the Platform or its users.
          </li>
          <li className="list-disc">
            Users must not scrape data from the Platform without prior consent.
          </li>
          <li className="list-disc">
            Users must not engage in spamming, phishing, or any other form of
            malicious or disruptive behavior.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">6. Privacy and Data Protection</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            The Platform collects and stores user data in accordance with its
            privacy policy.
          </li>
          <li className="list-disc">
            The Platform will take reasonable measures to protect user data but
            cannot guarantee absolute security.
          </li>
          <li className="list-disc">
            User information may be shared with third parties as necessary to
            provide the Platform's services or as required by law.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">7. Dispute Resolution</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            Users agree to resolve any disputes arising from the use of the
            Platform through good faith negotiation and communication.
          </li>
          <li className="list-disc">
            If a dispute cannot be resolved amicably, users may pursue
            arbitration or mediation as an alternative to litigation.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">8. Limitation of Liability</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            The Platform is provided on an "as-is" basis, and the Platform owner
            and operators are not liable for any losses, damages, or other
            issues arising from the use of the Platform.
          </li>
          <li className="list-disc">
            The Platform does not guarantee the authenticity, quality, or
            legality of NFTs listed on the Platform.
          </li>
        </ul>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">9. Termination</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            The Platform reserves the right to terminate or suspend user
            accounts or access to the Platform for violations of these Terms or
            any other reason deemed necessary.
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">10. Modifications to the Terms</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            The Platform may modify or update these Terms at any time. Users
            will be notified of any changes through the Platform.
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-[20px]">11. Governing Law and Jurisdiction</div>
        <ul className="ml-8 text-[13px]">
          <li className="list-disc">
            These Terms shall be governed by and interpreted in accordance with
            the laws of [Hong Kong].
          </li>
          <li className="list-disc">
            Any disputes arising from these Terms or the use of the Platform
            shall be subject to the exclusive jurisdiction of the courts in
            [Hong Kong].
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Faq;
