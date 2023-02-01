import Head from "next/head";
import React, { useState, useEffect } from "react";
// import { useRouter } from "next/router";
import { ThemeProvider } from "@mui/material/styles";
import { createStore, applyMiddleware } from "redux";
import { Provider } from "react-redux";
import thunk from "redux-thunk";
import { theme } from "../theme/index";
import rootReducer from "../redux";
import "../styles/index.css";
import Script from "next/script";
// import { WalletContextProvider } from "../components/walletContext";
import Header from "../components/header";
import "../styles/globals.css";
import { WalletManagerProvider, ChainInfoID, WalletType } from "@noahsaso/cosmodal";
import { ContractsProvider } from "contexts/contracts";
import { queryClient } from 'config/react-query'
import { QueryClientProvider } from 'react-query'
import { WalletProvider } from 'contexts/wallet'

const createStoreWithMiddleware = applyMiddleware(thunk)(createStore);
const store = createStoreWithMiddleware(rootReducer);
let classes = {
  modalContent: "cosmodal_className",
  modalOverlay: "cosmodal_className",
  modalHeader: "cosmodal_className",
  modalSubheader: "cosmodal_className",
  modalCloseButton: "cosmodal_className",
  walletList: "cosmodal_className",
  wallet: "cosmodal_className",
  walletImage: "cosmodal_className",
  walletInfo: "cosmodal_className",
  walletName: "cosmodal_className",
  walletDescription: "cosmodal_className",
  textContent: "cosmodal_className",
};
let walletConnectMetadata = {
  name: "Rebels",
  description: "Rebels official website",
  url: "https://rebelsnft.net",
  icons: ["https://cosmodal.example.app/walletconnect.png"],
};

export function ClientOnly({ children, ...delegated }) {
  const { setUseKeplrDesktop } = delegated;
  const [hasMounted, setHasMounted] = useState(false);
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (window?.keplr) {
        setUseKeplrDesktop(true);
      }
    }

    setHasMounted(true);
  }, [setUseKeplrDesktop]);
  if (!hasMounted) {
    return null;
  }
  return <div>{children}</div>;
  //return <div {...delegated}>{children}</div>;
}

function MyApp({ Component, pageProps }) {
  // const router = useRouter();
  const [useKeplrDesktop, setUseKeplrDesktop] = useState(false);
  return (
    <ClientOnly setUseKeplrDesktop={setUseKeplrDesktop}>
      <Head>
        <title>Rebels</title>
        <meta name="description" content="Rebels official website" />
        <link rel="apple-touch-icon" sizes="180x180" href={process.env.NEXT_PUBLIC_PREFIX + "/apple-touch-icon.png?v=1"} />
        <link rel="icon" type="image/png" sizes="32x32" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon-32x32.png?v=1"} />
        <link rel="icon" type="image/png" sizes="16x16" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon-16x16.png?v=1"} />
        <link rel="manifest" href={process.env.NEXT_PUBLIC_PREFIX + "/site.webmanifest?v=1"} />
        <link rel="mask-icon" href={process.env.NEXT_PUBLIC_PREFIX + "/safari-pinned-tab.svg?v=1"} color="#5bbad5" />
        <link rel="shortcut icon" href={process.env.NEXT_PUBLIC_PREFIX + "/favicon.ico?v=1"} />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff"></meta>
      </Head>

      <Script strategy="lazyOnload" src="https://plausible.thomasdev.io/js/plausible.js" />
      <QueryClientProvider client={queryClient}>
        <WalletManagerProvider
          defaultChainId={ChainInfoID.Stargaze1}
          enabledWalletTypes={[WalletType.Keplr, WalletType.WalletConnectKeplr]}
          localStorageKey="keplr_wallet"
          preselectedWalletType={useKeplrDesktop ? WalletType.Keplr : WalletType.WalletConnectKeplr}
          classNames={classes}
          walletConnectClientMeta={walletConnectMetadata}
        >      <WalletProvider>

          <ContractsProvider>
            {/* <WalletContextProvider> */}
            <ThemeProvider theme={theme}>
              <Provider store={store}>
                <Header />
                <Component {...pageProps} />
              </Provider>
            </ThemeProvider>
            {/* </WalletContextProvider> */}
          </ContractsProvider>
          </WalletProvider>
        </WalletManagerProvider>
      </QueryClientProvider>
    </ClientOnly>
  );
}

export default MyApp;

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// import reportWebVitals from './reportWebVitals';
// reportWebVitals();
