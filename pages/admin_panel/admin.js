import Link from "next/link";
import { withRouter } from "next/router";
import {AddRafflesTab,RemoveRafflesTab} from "../../components/adminComponents/RaffleTab";
import {AdsTab} from "../../components/adminComponents/AdTab";
import HomeTab from "../../components/adminComponents/HomeTab";
/* eslint-disable react/no-unstable-nested-components  */


function Tabs({ router, props }) {
  var {
    query: { tab },
  } = router;
  let isTabAdminHome = tab === "home" || tab == null;
  let isTabAds = tab === "ads";
  let isTabAddRaffles = tab === "addraffles";
  let isTabRemoveRaffles = tab === "removeraffles";
  let isTabPurchased = tab === "purchased";

  if (isTabAdminHome === false && isTabAddRaffles === false && isTabAds === false && isTabRemoveRaffles === false && isTabPurchased === false) {
    isTabAdminHome = true;
    router.push("?tab=home");
  }

  function TabHeadLink(props) {
    return (
      <div className={props.active || null}>
        <Link legacyBehavior href={{ query: { tab: props?.name?.toLowerCase() } }}>
          <a>
            <h5>{props.name}</h5>
          </a>
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="admin_page_header" style={{ display: "flex", marginTop: "100px", justifyContent: "space-around" }}>
        <TabHeadLink active={`${isTabAdminHome ? "activeTab" : ""}`} name="Home" />
        <Link legacyBehavior href="/admin_panel/info">
          <a>
            <h5>info</h5>
          </a>
        </Link>
        <TabHeadLink active={`${isTabAds ? "activeTab" : ""}`} name="ads" />
        <TabHeadLink active={`${isTabAddRaffles ? "activeTab" : ""}`} name="addRaffles" />
        <TabHeadLink active={`${isTabRemoveRaffles ? "activeTab" : ""}`} name="removeRaffles" />
      </div>

      <div className="admin_page_container">
        {isTabAdminHome && <HomeTab props={props} />}
        {isTabAddRaffles && <AddRafflesTab />}
        {isTabRemoveRaffles && <RemoveRafflesTab />}
        {isTabAds && <AdsTab />}
      </div>
    </>
  );
}




export default withRouter(Tabs);
