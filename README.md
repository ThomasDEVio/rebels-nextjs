## Rebels Website

Rebels Website is built with NextJS, based on React.


--todo 2022

-perhaps add all metadata for each nft in database, so that we can display it on the site (will help with upgrade)

-add all nfts/users to database (populate db) possibly use an RPC to interogate contract for each NFT
-find reliable way to get users NFTs when connecting, perhaps use a RPC to interogate contract for each NFT
-find reliable way to track transfers.
-link user/NFTs more tightly together
##remove the sleep(1000) and make a more reliable system, like a callback or smth cause after you click stake all/unstake you can see daily earnings chaninging

-check if running a node is necessary, if so, find a way to run a node on a server
--create admin records table, add all interactions here such as, adding points to users, spending points, gifting points, subtracting points for transfers, etc

--sign  message to auth users on stake/etc