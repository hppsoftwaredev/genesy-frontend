import { IMAGE_CDN } from "../../utils/constants";
import { I_NFT, I_PROFILE } from "../../utils/interface";
import { dateDifFromNow } from "../../utils/utils";
import LinkWithSearchParams from "../LinkWithSearchParams";

type ICollectProps = {
  nft?: I_NFT;
  profile?: I_PROFILE;
};
const CollectCard = ({ nft, profile }: ICollectProps) => {
  return (
    <div className="flex flex-col py-4 cursor-pointer w-full">
      <LinkWithSearchParams
        to={{
          pathname: `/profile/${profile?.wallet}/created`,
        }}
      >
        <div className="flex gap-4 items-center pt-2">
          <img
            src={`${IMAGE_CDN}/width=400,format=webp,onerror=redirect/${profile?.avatarLink}`}
            alt="avatar"
            className="w-6 h-6"
          />
          <div className="font-semibold text-[16px]">{profile?.username}</div>
        </div>
      </LinkWithSearchParams>
      <div className="flex text-sm w-full">
        <div className="itemNft">
          <div className="flex justify-between  my-3 gap-4">
            <div className="truncate text-[12px]">{nft?.name}</div>
            <div className="truncate  text-[12px]">
              {dateDifFromNow(
                (nft?.lastSoldAmount === 0 ? nft?.mintedAt : nft?.lastSoldAt) ||
                  new Date()
              )}
            </div>
          </div>
          <LinkWithSearchParams
            to={{
              pathname: `/assets/${nft?.tokenId!}`,
            }}
            className="w-full"
          >
            <img
              src={`${IMAGE_CDN}/width=400,format=webp,onerror=redirect/${nft?.imageLink}`}
              alt="test"
              className="primary-nft w-full"
            />
          </LinkWithSearchParams>
        </div>
        <div className="nft-price text-end flex justify-end">
          <div className="border-l h-8 border-black ml-[7px] mb-2" />
          <div className="text-[12px]">
            {nft?.lastSoldAmount === 0 ? nft?.price : nft?.lastSoldAmount} TZ
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollectCard;
