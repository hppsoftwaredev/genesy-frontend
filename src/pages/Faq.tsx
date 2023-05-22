const Faq = () => {
  return (
    <div className="max-w-[1024px] mx-auto py-4 sm:px-8 lg:px-0">
      <div className="text-3xl text-center py-4">
        Frequently Asked Questions (FAQ)
      </div>
      <div className="flex flex-col gap-4">
        <div className="text-2xl">What is an NFT?</div>
        <div>
          An NFT, or non-fungible token, is a unique digital asset that
          represents ownership or proof of authenticity of a specific item or
          piece of content. On our Tezos-based NFT marketplace, these tokens are
          created and traded using the Tezos blockchain.
        </div>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">How does the Tezos NFT marketplace work?</div>
        <div>
          The Tezos NFT marketplace is a platform where users can buy and sell
          NFTs specifically built on the Tezos blockchain. Sellers can list
          their Tezos-based NFTs for sale, and buyers can browse the available
          listings and purchase the desired NFTs using Tezos (XTZ) as the
          primary currency. The marketplace facilitates the secure transaction
          and ensures ownership transfer.
        </div>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">
          How do I buy an NFT on the Tezos NFT marketplace?
        </div>
        <div>
          To buy an NFT on our Tezos NFT marketplace, browse the listings and
          select the NFT you wish to purchase. Follow the designated purchase
          process, which typically involves confirming the transaction details
          and making the payment using Tezos (XTZ). Once the transaction is
          completed, the ownership of the NFT will be transferred to you.
        </div>
      </div>
      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">
          How do I sell an NFT on the Tezos NFT marketplace?
        </div>
        <div>
          To sell an NFT on our Tezos NFT marketplace, create an
          account(currently only by invitation) and follow the listing process
          provided. This usually involves uploading the digital file or
          providing the necessary details and setting a price for your
          Tezos-based NFT. Once listed, potential buyers can browse and make
          offers on your NFT. When a buyer completes the purchase, the ownership
          is transferred, and you will receive the payment in Tezos (XTZ) or
          other Tezos-based tokens.
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">Marketplace Fees Structure & Royalties</div>
        <ul className="ml-8">
          <li className="list-disc">
            We charge 5% fee for all sales, primary and secondary
          </li>
          <li className="list-disc">
            Artists can set a royalty fee between 0 and 10%
          </li>
        </ul>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">
          How is the authenticity of a Tezos-based NFT verified?
        </div>
        <div>
          Tezos-based NFTs on our marketplace are verified using the Tezos
          blockchain, which ensures their uniqueness and authenticity. Each
          Tezos-based NFT has a unique identifier and ownership history recorded
          on the Tezos blockchain, providing transparent proof of ownership and
          verifying its originality.
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">What type of tokens can I mint?</div>
        <div>
          <ul className="ml-8">
            <li className="list-disc">images (.png, jpg, .gif)</li>
            <li className="list-disc">audio (.mp3, .wav)</li>
            <li className="list-disc">vector (.svg)</li>
            <li className="list-disc">PDF (.pdf)</li>
          </ul>
          <div>The maximum is currently 10 MB</div>
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">Contract addresses:</div>
        <div>
          <div>These are the main contract Tezos Mainnet addresses:</div>
          <ul className="ml-8">
            <li className="list-disc">Items:</li>
            <li className="list-disc">Market:</li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-4 py-4">
        <div className="text-2xl">IMPORTANT NOTICE:</div>
        <div>
          We are running an experiment, take it at your own risk. Smart
          Contracts has been reviewed but not been audited.
        </div>
      </div>
    </div>
  );
};

export default Faq;
