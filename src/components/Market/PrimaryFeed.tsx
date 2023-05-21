import { useEffect, useState, useRef } from "react";
import CollectCard from "./CollectCard";
import { FaSort } from "react-icons/fa";
import { API_ENDPOINT } from "../../utils/constants";
import { I_NFT } from "../../utils/interface";
import axios from "axios";
import { useTezosCollectStore } from "../../store";
import InfiniteScroll from "react-infinite-scroll-component";
interface propsType {
  setIsControl: React.Dispatch<React.SetStateAction<boolean>>;
  setOrderBy: React.Dispatch<React.SetStateAction<number>>;
  orderBy: number;
}

const SortBoard = (props: propsType) => {
  const { activeAddress } = useTezosCollectStore();

  return (
    <div className="absolute top-8 bg-white  w-36 right-0 menu-shadow ">
      <div
        className={`${
          props.orderBy === 0 ? "bg-gray-200" : ""
        } px-4 py-2 hover:bg-gray-300`}
        onClick={() => {
          props.setOrderBy(0);
          props.setIsControl(false);
        }}
      >
        Chronogical
      </div>
      {activeAddress && (
        <div
          className={`${
            props.orderBy === 1 ? "bg-gray-200" : ""
          } px-4 py-2 hover:bg-gray-300`}
          onClick={() => {
            props.setOrderBy(1);
            props.setIsControl(false);
          }}
        >
          Under Radar
        </div>
      )}
    </div>
  );
};

const PrimaryFeed = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { findProfileById, profile, profileReady, activeAddress } =
    useTezosCollectStore();
  useEffect(() => {
    function handleClickOutside(event: any) {
      if (ref.current && !ref.current.contains(event.target)) {
        setIsControl(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref]);
  const [orderBy, setOrderBy] = useState<number>(profile.feedOrder);
  const [currentPage, setCurrentPage] = useState<number | null>(null);
  const [hasMoreItems, setHasMoreItems] = useState<boolean>(true);
  useEffect(() => {
    const fetchItem = async () => {
      const { data: _nftItems }: { data: I_NFT[] } = await axios.get(
        `${API_ENDPOINT}/nfts/primary/${orderBy}/0/5?address=${activeAddress}`
      );

      console.log("_nftItems", _nftItems);
      setNftItems(_nftItems);
      setCurrentPage(0);
      if (_nftItems.length === 0) {
        setHasMoreItems(false);
      } else {
        setHasMoreItems(true);
      }
    };
    if (profileReady) {
      fetchItem();
    }
  }, [orderBy, profileReady]);
  const fetchMoreData = async () => {
    if (profileReady) {
      setCurrentPage(currentPage! + 1);
      const { data: _nftItems }: { data: I_NFT[] } = await axios.get(
        `${API_ENDPOINT}/nfts/primary/${orderBy}/${
          currentPage! + 1
        }/5?address=${activeAddress}`
      );
      if (_nftItems.length === 0) {
        setHasMoreItems(false);
      }
      setNftItems([...nftItems, ..._nftItems]);
    }
  };

  const [nftItems, setNftItems] = useState<I_NFT[]>([]);
  const [isControl, setIsControl] = useState<boolean>(false);

  return (
    <div>
      <div className="flex justify-end relative mt-2" ref={ref}>
        <button
          className="hover:cursor-pointer"
          onClick={() => {
            setIsControl(!isControl);
          }}
        >
          <FaSort />
        </button>
        {isControl && (
          <SortBoard
            setIsControl={setIsControl}
            setOrderBy={setOrderBy}
            orderBy={orderBy}
          />
        )}
      </div>
      <InfiniteScroll
        dataLength={nftItems.length}
        next={fetchMoreData}
        hasMore={hasMoreItems}
        loader={<h4>Loading...</h4>}
      >
        <div className="flex gap-[184px]">
          <div className="flex flex-col w-1/2 gap-[184px]">
            {nftItems
              ?.filter((word, index) => index % 2 === 0)
              ?.map((item, index) => (
                <div className="flex w-full" key={index}>
                  <CollectCard
                    nft={item}
                    profile={findProfileById(item.artist)}
                  />
                </div>
              ))}
          </div>
          <div className="flex flex-col w-1/2 items-end mt-[25%] gap-[184px]">
            {nftItems
              ?.filter((word, index) => index % 2 === 1)
              ?.map((item, index) => (
                <div className="flex w-full" key={index}>
                  <CollectCard
                    nft={item}
                    profile={findProfileById(item.artist)}
                  />
                </div>
              ))}
          </div>
        </div>
      </InfiniteScroll>
    </div>
  );
};

export default PrimaryFeed;
