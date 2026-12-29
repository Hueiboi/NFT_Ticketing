import React, { useCallback, useEffect, useRef, useState } from "react";
import { ethers } from "ethers";
import { connectWalletAccount } from "../utils/walletConnection";
import { validateBlockchainConnection, getBlockchainLoadError } from "../utils/blockchainConnection";
import {
  getExplorerAddressUrl,
  getExplorerTxUrl,
  getMetaMaskDeepLink,
  isMobileBrowser,
  shortenAddress,
} from "../utils/networkConfig";
import {
  Badge,
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Menu,
  MenuButton,
  MenuDivider,
  MenuItem,
  MenuList,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
} from "@chakra-ui/react";

import EventArtifact from "../contracts/Event.json";
import EventCreatorArtifact from "../contracts/EventCreator.json";
import contractAddress from "../contracts/contract-address.json";

import { TransactionErrorMessage } from "./error_handling/TransactionErrorMessage";
import { WaitingForTransactionMessage } from "./error_handling/WaitingForTransactionMessage";
import { NetworkErrorMessage } from "./error_handling/NetworkErrorMessage";
import { TxSuccessModal } from "./TxSuccessModal";

import { BuyTickets } from "./tabs/BuyTickets";
import { MyTickets } from "./tabs/MyTickets";
import { EntryGate } from "./tabs/EntryGate";
import { CreateEvent } from "./tabs/CreateEvent";
import { MyEvents } from "./tabs/MyEvents";
import { fetchOwnedTickets, runInBatches } from "../utils/rpcHelpers";

const NETWORK_ID = process.env.REACT_APP_CHAIN_ID || "31337";
const CHAIN_HEX = `0x${Number(NETWORK_ID).toString(16)}`;
const NETWORK_NAME = process.env.REACT_APP_CHAIN_NAME || "Hardhat Local";
const CURRENCY_SYMBOL = process.env.REACT_APP_CURRENCY_SYMBOL || "ETH";
const EVENT_CREATOR_ADDRESS =
  process.env.REACT_APP_EVENT_CREATOR_ADDRESS || contractAddress.EventCreator;
const LOCAL_RPC_URL = process.env.REACT_APP_RPC_URL
  ? new URL(process.env.REACT_APP_RPC_URL, window.location.origin).href
  : "http://127.0.0.1:8545";
const BALANCE_POLL_INTERVAL_MS = 15000;
const BALANCE_POLL_BACKOFF_MS = 60000;
const EVENT_LOAD_BATCH_SIZE = 5;
const CONFIG_ERROR =
  process.env.NODE_ENV === "production" &&
  (!process.env.REACT_APP_RPC_URL ||
    !process.env.REACT_APP_CHAIN_ID ||
    !process.env.REACT_APP_EVENT_CREATOR_ADDRESS)
    ? "Thiếu cấu hình blockchain: đặt REACT_APP_RPC_URL, REACT_APP_CHAIN_ID và REACT_APP_EVENT_CREATOR_ADDRESS trên Render rồi chọn Save, rebuild, and deploy."
    : !ethers.utils.isAddress(EVENT_CREATOR_ADDRESS || "")
      ? "REACT_APP_EVENT_CREATOR_ADDRESS không phải địa chỉ contract hợp lệ."
      : "";

function getRpcErrorMessage(error) {
  if (error?.code === 4001 || error?.code === "ACTION_REJECTED") {
    return "Bạn đã từ chối yêu cầu trên MetaMask.";
  }
  const rpcMessage = [error?.message, error?.data?.message, error?.error?.message]
    .filter(Boolean)
    .join(" ");
  if (/too many errors|too many requests|rate limit|\b429\b/i.test(rpcMessage)) {
    return "RPC đang bị giới hạn hoặc lỗi liên tiếp. Kiểm tra/đổi RPC của mạng đang chọn trong MetaMask rồi thử lại. RPC của MetaMask có thể khác REACT_APP_RPC_URL trên Render.";
  }
  if (error?.reason) {
    return String(error.reason);
  }
  if (error?.data?.message) {
    return String(error.data.message);
  }
  if (error?.message) {
    return String(error.message);
  }
  return "Đã xảy ra lỗi không xác định.";
}

function NavIcon({ kind, active }) {
  const color = active ? "#83c3ff" : "#acacac";
  const common = {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (kind === "explore") {
    return (
      <svg {...common}>
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    );
  }
  if (kind === "tickets") {
    return (
      <svg {...common}>
        <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
        <path d="M13 5v2" />
        <path d="M13 17v2" />
        <path d="M13 11v2" />
      </svg>
    );
  }
  if (kind === "gate") {
    return (
      <svg {...common}>
        <path d="M3 7V5a2 2 0 0 1 2-2h2" />
        <path d="M17 3h2a2 2 0 0 1 2 2v2" />
        <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
        <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
        <line x1="7" y1="12" x2="17" y2="12" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}


export function Dapp() {
  const [selectedAddress, setSelectedAddress] = useState(undefined);
  const [balance, setBalance] = useState(undefined);
  const [txBeingSent, setTxBeingSent] = useState(undefined);
  const [transactionError, setTransactionError] = useState(undefined);
  const [networkError, setNetworkError] = useState(undefined);
  const [networkErrorAction, setNetworkErrorAction] = useState(null);
  const [rpcConnected, setRpcConnected] = useState(false);
  const [rpcError, setRpcError] = useState("");
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [refreshingEvents, setRefreshingEvents] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [eventCreator, setEventCreator] = useState(null);
  const [pendingPurchase, setPendingPurchase] = useState(null);
  const [txSuccess, setTxSuccess] = useState(null);
  const [copiedWallet, setCopiedWallet] = useState(false);

  const providerRef = useRef(null);
  const connectingWalletRef = useRef(false);
  const eventCreatorRef = useRef(null);
  const selectedAddressRef = useRef(undefined);
  const eventsRequestIdRef = useRef(0);

  const dismissTransactionError = useCallback(() => {
    setTransactionError(undefined);
  }, []);

  const dismissNetworkError = useCallback(() => {
    setNetworkError(undefined);
    setNetworkErrorAction(null);
  }, []);

  const updateBalance = useCallback(async (addressOverride, providerOverride) => {
    const addr = addressOverride || selectedAddressRef.current;
    const provider = providerOverride || providerRef.current;
    if (!provider || !addr) return;

    const rawBalance = await provider.getBalance(addr);
    if (selectedAddressRef.current !== addr) return;
    setBalance(Number(ethers.utils.formatEther(rawBalance)).toFixed(4));
  }, []);

  const getEventsData = useCallback(
    async (addressOverride, providerOverride, creatorOverride) => {
      const addr =
        addressOverride !== undefined
          ? addressOverride
          : selectedAddressRef.current;
      const provider = providerOverride || providerRef.current;
      const creator = creatorOverride || eventCreatorRef.current;
      if (!creator || !provider) {
        return;
      }

      const requestId = ++eventsRequestIdRef.current;
      let loadStage = "connection";
      try {
        await validateBlockchainConnection(provider, EVENT_CREATOR_ADDRESS, NETWORK_ID, NETWORK_NAME);
        loadStage = "factory";
        const eventAddresses = await creator.getEvents();
        loadStage = "events";
        const contractRunner = addr ? provider.getSigner(addr) : provider;
        const currentUser = addr ? addr.toLowerCase() : null;

        const fetchEventSummary = async (eventAddr) => {
          const thisEvent = new ethers.Contract(
            eventAddr,
            EventArtifact.abi,
            contractRunner
          );

          const [
            owner,
            name,
            symbol,
            numTicketsBN,
            numTicketsLeftBN,
            totalMintedBN,
            price,
            stage,
            revenue,
            balanceBN,
          ] = await Promise.all([
            thisEvent.owner(),
            thisEvent.name(),
            thisEvent.symbol(),
            thisEvent.numTickets(),
            thisEvent.numTicketsLeft(),
            thisEvent.totalMinted(),
            thisEvent.price(),
            thisEvent.stage(),
            provider.getBalance(eventAddr),
            currentUser ? thisEvent.balanceOf(addr) : Promise.resolve(null),
          ]);

          const totalMinted = totalMintedBN.toNumber();
          const myTicketsNum = balanceBN ? balanceBN.toNumber() : 0;
          const { myTickets, myTicketsID } = await fetchOwnedTickets(
            thisEvent,
            addr,
            currentUser,
            myTicketsNum,
            totalMinted
          );

          return {
            contract: thisEvent,
            contractAddress: eventAddr,
            owner,
            name,
            symbol,
            numTickets: numTicketsBN.toNumber(),
            numTicketsLeft: numTicketsLeftBN.toNumber(),
            totalMinted,
            price,
            priceEth: ethers.utils.formatEther(price),
            stage: Number(stage),
            revenue,
            revenueEth: ethers.utils.formatEther(revenue),
            myTicketsNum,
            myTicketsID,
            myTickets,
          };
        };

        const eventsData = await runInBatches(
          eventAddresses,
          EVENT_LOAD_BATCH_SIZE,
          fetchEventSummary
        );

        if (
          requestId === eventsRequestIdRef.current &&
          selectedAddressRef.current === addr
        ) {
          setEvents(eventsData);
          setRpcConnected(true);
          setRpcError("");
          setEventsLoading(false);
        }
      } catch (err) {
        if (requestId === eventsRequestIdRef.current) {
          setRpcConnected(false);
          setRpcError(
            getBlockchainLoadError(err, loadStage, NETWORK_NAME, NETWORK_ID)
          );
          setEventsLoading(false);
        }
      }
    },
    []
  );

  const handleRefreshEvents = useCallback(async () => {
    if (refreshingEvents) return;
    setRefreshingEvents(true);
    try {
      await Promise.allSettled([getEventsData(), updateBalance()]);
    } finally {
      setRefreshingEvents(false);
    }
  }, [refreshingEvents, getEventsData, updateBalance]);

  useEffect(() => {
    selectedAddressRef.current = selectedAddress;
    setEventsLoading(true);
    if (CONFIG_ERROR) {
      setRpcError(CONFIG_ERROR);
      setRpcConnected(false);
      setEventsLoading(false);
      return;
    }

    if (!selectedAddress) {
      const readProvider = new ethers.providers.JsonRpcProvider(LOCAL_RPC_URL);
      const readCreator = new ethers.Contract(
        EVENT_CREATOR_ADDRESS,
        EventCreatorArtifact.abi,
        readProvider
      );

      providerRef.current = readProvider;
      eventCreatorRef.current = readCreator;
      setEventCreator(readCreator);
      setBalance(undefined);

      getEventsData(undefined, readProvider, readCreator);

      return () => {
        eventsRequestIdRef.current += 1;
      };
    }

    const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
    const signerCreator = new ethers.Contract(
      EVENT_CREATOR_ADDRESS,
      EventCreatorArtifact.abi,
      web3Provider.getSigner(selectedAddress)
    );

    providerRef.current = web3Provider;
    eventCreatorRef.current = signerCreator;
    setEventCreator(signerCreator);

    getEventsData(selectedAddress, web3Provider, signerCreator);

    let cancelled = false;
    let pollTimeout;
    const pollBalance = async () => {
      let delay = BALANCE_POLL_INTERVAL_MS;
      if (typeof document === "undefined" || document.visibilityState === "visible") {
        try {
          await updateBalance(selectedAddress, web3Provider);
        } catch {
          delay = BALANCE_POLL_BACKOFF_MS;
        }
      }
      if (!cancelled) pollTimeout = setTimeout(pollBalance, delay);
    };
    pollBalance();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible" && !cancelled) {
        updateBalance(selectedAddress, web3Provider).catch(() => {});
      }
    };

    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }

    return () => {
      cancelled = true;
      clearTimeout(pollTimeout);
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      }
      eventsRequestIdRef.current += 1;
    };
  }, [selectedAddress, updateBalance, getEventsData]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.ethereum) {
      return undefined;
    }

    const handleAccountsChanged = (accounts) => {
      if (connectingWalletRef.current) return;
      const nextAddress = accounts && accounts[0];
      if (!nextAddress) {
        eventsRequestIdRef.current += 1;
        selectedAddressRef.current = undefined;
        setSelectedAddress(undefined);
        setBalance(undefined);
        setTxBeingSent(undefined);
        setTransactionError(undefined);
        setPendingPurchase(null);
        return;
      }
      setSelectedAddress(nextAddress);
    };

    const handleChainChanged = () => {
      if (connectingWalletRef.current) return;
      window.location.reload();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
      window.ethereum.removeListener?.("chainChanged", handleChainChanged);
    };
  }, []);

  async function ensureLocalNetwork() {
    const chainIdHex = await window.ethereum.request({ method: "eth_chainId" });
    if (
      (chainIdHex && chainIdHex.toLowerCase() !== CHAIN_HEX) ||
      (window.ethereum.networkVersion &&
        window.ethereum.networkVersion !== NETWORK_ID)
    ) {
      try {
        await window.ethereum.request({
          method: "wallet_switchEthereumChain",
          params: [{ chainId: CHAIN_HEX }],
        });
      } catch (switchError) {
        if (switchError?.code === 4902) {
          await window.ethereum.request({
            method: "wallet_addEthereumChain",
            params: [
              {
                chainId: CHAIN_HEX,
                chainName: NETWORK_NAME,
                rpcUrls: [LOCAL_RPC_URL],
                nativeCurrency: {
                  name: CURRENCY_SYMBOL,
                  symbol: CURRENCY_SYMBOL,
                  decimals: 18,
                },
              },
            ],
          });
        } else {
          throw switchError;
        }
      }
    }
  }

  async function connectWallet(options = {}) {
    if (connectingWalletRef.current) return null;
    if (CONFIG_ERROR) {
      setNetworkError(CONFIG_ERROR);
      setNetworkErrorAction(null);
      return null;
    }
    if (typeof window === "undefined" || window.ethereum === undefined) {
      const deepLink = getMetaMaskDeepLink();
      if (isMobileBrowser() && deepLink) {
        setNetworkError(
          "Trên điện thoại, hãy mở trang này bằng trình duyệt bên trong ứng dụng MetaMask Mobile để kết nối ví và ký QR."
        );
        setNetworkErrorAction({
          label: "Mở trong MetaMask",
          href: deepLink,
        });
      } else {
        setNetworkError(
          "Chưa phát hiện ví MetaMask trên trình duyệt. Hãy cài extension MetaMask (metamask.io/download) hoặc mở bằng MetaMask Mobile."
        );
        setNetworkErrorAction(
          deepLink
            ? { label: "Mở trong MetaMask", href: deepLink }
            : { label: "Tải MetaMask", href: "https://metamask.io/download/" }
        );
      }
      return null;
    }

    try {
      connectingWalletRef.current = true;
      setNetworkError(undefined);
      setNetworkErrorAction(null);
      selectedAddressRef.current = undefined;
      setSelectedAddress(undefined);
      setEvents([]);
      const address = await connectWalletAccount(
        window.ethereum,
        ensureLocalNetwork,
        NETWORK_ID,
        options.refreshPermissions === true
      );
      setSelectedAddress(address);
      return address;
    } catch (error) {
      setNetworkError(getRpcErrorMessage(error));
      setNetworkErrorAction(null);
      return null;
    } finally {
      connectingWalletRef.current = false;
    }
  }

  function getSignerEventContract(eventAddr) {
    const web3Provider = new ethers.providers.Web3Provider(window.ethereum);
    return new ethers.Contract(
      eventAddr,
      EventArtifact.abi,
      web3Provider.getSigner(selectedAddress)
    );
  }

  function handleSelectPurchase(eventItem) {
    setPendingPurchase({
      contractAddress: eventItem.contractAddress,
      name: eventItem.name,
      symbol: eventItem.symbol,
      price: eventItem.price,
      priceEth: eventItem.priceEth,
      numTicketsLeft: eventItem.numTicketsLeft,
    });
    setActiveTab(1);
  }

  async function handleCopyWallet() {
    if (!selectedAddress) return;
    try {
      await navigator.clipboard.writeText(selectedAddress);
      setCopiedWallet(true);
      setTimeout(() => setCopiedWallet(false), 1800);
    } catch {
      setCopiedWallet(false);
    }
  }

  const navTabs = [
    { label: "Khám phá sự kiện", mobileLabel: "Sự kiện", icon: "explore" },
    {
      label: "Vé của tôi",
      mobileLabel: "Vé của tôi",
      icon: "tickets",
      hasPending: !!pendingPurchase,
    },
    { label: "Soát vé (Gate)", mobileLabel: "Soát vé", icon: "gate" },
    { label: "Ban tổ chức", mobileLabel: "Tổ chức", icon: "organizer" },
  ];

  const walletExplorerUrl = selectedAddress
    ? getExplorerAddressUrl(selectedAddress, NETWORK_ID)
    : "";
  const pendingTxExplorerUrl = txBeingSent
    ? getExplorerTxUrl(txBeingSent, NETWORK_ID)
    : "";
  const successTxExplorerUrl = txSuccess?.txHash
    ? getExplorerTxUrl(txSuccess.txHash, NETWORK_ID)
    : "";

  return (
    <Box minH="100vh" bg="#000000" color="#ffffff" overflowX="clip">
      <Tabs
        index={activeTab}
        onChange={setActiveTab}
        variant="unstyled"
        isLazy={false}
      >
        {/* Sticky OpenSea Dark Navbar */}
        <Box
          as="header"
          position="sticky"
          top={0}
          zIndex={100}
          bg="rgba(0, 0, 0, 0.88)"
          backdropFilter="blur(12px)"
          borderBottom="1px solid"
          borderColor="#202020"
        >
          <Container maxW="1240px" px={{ base: 4, md: 6 }} py={{ base: 3, md: 3.5 }}>
            <Flex align="center" justify="space-between" gap={3}>
              {/* Left: Brand + Active Network status */}
              <HStack spacing={{ base: 2, sm: 3 }} minW={0}>
                <Text
                  fontSize={{ base: "lg", sm: "xl" }}
                  fontWeight="700"
                  letterSpacing="-0.02em"
                  color="#ffffff"
                  cursor="pointer"
                  flexShrink={0}
                  onClick={() => setActiveTab(0)}
                >
                  NFT
                  <Text as="span" color="#83c3ff">
                    ix
                  </Text>
                </Text>
                <HStack
                  spacing={1.5}
                  px={{ base: 2, sm: 2.5 }}
                  py={1}
                  bg="#0c0c0c"
                  border="1px solid"
                  borderColor="#202020"
                  borderRadius="9999px"
                  minW={0}
                  title={`${NETWORK_NAME} (Chain ID: ${NETWORK_ID})`}
                >
                  <Box
                    w="7px"
                    h="7px"
                    flexShrink={0}
                    borderRadius="9999px"
                    bg={rpcConnected ? "#10B981" : "#F43F5E"}
                    boxShadow={
                      rpcConnected
                        ? "0 0 8px rgba(16, 185, 129, 0.8)"
                        : "0 0 8px rgba(244, 63, 94, 0.8)"
                    }
                  />
                  <Text
                    fontSize="xs"
                    fontFamily="mono"
                    color="#acacac"
                    maxW={{ base: "96px", sm: "180px", md: "none" }}
                    isTruncated
                  >
                    {NETWORK_NAME}
                  </Text>
                </HStack>
              </HStack>

              {/* Center: 4 Navigation Tabs (Desktop / Tablet landscape) */}
              <TabList
                display={{ base: "none", lg: "flex" }}
                gap={1}
                p={1}
                bg="#0c0c0c"
                border="1px solid"
                borderColor="#202020"
                borderRadius="12px"
              >
                {navTabs.map((item) => (
                  <Tab
                    key={item.label}
                    px={3.5}
                    py={2}
                    fontSize="sm"
                    fontWeight="600"
                    color="#acacac"
                    borderRadius="10px"
                    whiteSpace="nowrap"
                    transition="all 250ms cubic-bezier(0.16, 1, 0.3, 1)"
                    _hover={{ color: "#ffffff", bg: "#141414" }}
                    _selected={{
                      color: "#000000",
                      bg: "#83c3ff",
                    }}
                  >
                    <HStack spacing={2}>
                      <Text>{item.label}</Text>
                      {item.hasPending && (
                        <Box
                          w="7px"
                          h="7px"
                          borderRadius="9999px"
                          bg="#10B981"
                        />
                      )}
                    </HStack>
                  </Tab>
                ))}
              </TabList>

              {/* Right: Wallet Action / Menu Pill */}
              <Box flexShrink={0}>
                {!selectedAddress ? (
                  <Button
                    bg="#83c3ff"
                    color="#000000"
                    fontWeight="700"
                    fontSize={{ base: "xs", sm: "sm" }}
                    px={{ base: 3.5, sm: 5 }}
                    h={{ base: "36px", sm: "40px" }}
                    borderRadius="12px"
                    transition="all 250ms cubic-bezier(0.16, 1, 0.3, 1)"
                    _hover={{ bg: "#a2d3ff", transform: "translateY(-1px)" }}
                    onClick={connectWallet}
                  >
                    Connect Wallet
                  </Button>
                ) : (
                  <Menu placement="bottom-end" autoSelect={false}>
                    <MenuButton
                      as={Button}
                      variant="unstyled"
                      display="inline-flex"
                      alignItems="center"
                      px={{ base: 2.5, sm: 3.5 }}
                      h={{ base: "36px", sm: "40px" }}
                      bg="#141414"
                      border="1px solid"
                      borderColor="#202020"
                      borderRadius="9999px"
                      _hover={{ borderColor: "#83c3ff" }}
                      _active={{ bg: "#141414" }}
                    >
                      <HStack spacing={2}>
                        <Box
                          w="8px"
                          h="8px"
                          borderRadius="9999px"
                          bg="#10B981"
                          flexShrink={0}
                        />
                        <Text fontFamily="mono" fontSize="xs" color="#ffffff">
                          <Box as="span" display={{ base: "inline", sm: "none" }}>
                            {shortenAddress(selectedAddress, 4, 3)}
                          </Box>
                          <Box as="span" display={{ base: "none", sm: "inline" }}>
                            {shortenAddress(selectedAddress)}
                          </Box>
                        </Text>
                        {balance !== undefined && (
                          <Badge
                            display={{ base: "none", sm: "inline-flex" }}
                            px={2}
                            py={0.5}
                            borderRadius="9999px"
                            bg="#0c0c0c"
                            border="1px solid"
                            borderColor="#202020"
                            color="#83c3ff"
                            fontFamily="mono"
                            fontSize="xs"
                            textTransform="none"
                          >
                            {balance} {CURRENCY_SYMBOL}
                          </Badge>
                        )}
                      </HStack>
                    </MenuButton>
                    <MenuList
                      bg="#0c0c0c"
                      border="1px solid"
                      borderColor="#202020"
                      borderRadius="14px"
                      p={1.5}
                      minW="240px"
                      boxShadow="0 16px 40px rgba(0, 0, 0, 0.7)"
                    >
                      <Box px={3} py={2}>
                        <Text fontSize="xs" color="#acacac">
                          Ví đang kết nối • {NETWORK_NAME}
                        </Text>
                        <Text
                          fontFamily="mono"
                          fontSize="xs"
                          color="#ffffff"
                          mt={0.5}
                        >
                          {shortenAddress(selectedAddress, 10, 8)}
                        </Text>
                        {balance !== undefined && (
                          <Text
                            fontFamily="mono"
                            fontSize="sm"
                            fontWeight="700"
                            color="#83c3ff"
                            mt={1}
                          >
                            {balance} {CURRENCY_SYMBOL}
                          </Text>
                        )}
                      </Box>
                      <MenuDivider borderColor="#202020" />
                      <MenuItem
                        bg="transparent"
                        color="#ffffff"
                        fontSize="sm"
                        borderRadius="10px"
                        _hover={{ bg: "#141414" }}
                        onClick={handleCopyWallet}
                      >
                        {copiedWallet ? "Đã copy địa chỉ ví ✓" : "Copy địa chỉ ví"}
                      </MenuItem>
                      <MenuItem
                        bg="transparent"
                        color="#ffffff"
                        fontSize="sm"
                        borderRadius="10px"
                        _hover={{ bg: "#141414" }}
                        onClick={() => connectWallet({ refreshPermissions: true })}
                      >
                        Đổi ví / Cấp lại quyền
                      </MenuItem>
                      <MenuItem
                        bg="transparent"
                        color="#ffffff"
                        fontSize="sm"
                        borderRadius="10px"
                        _hover={{ bg: "#141414" }}
                        onClick={handleRefreshEvents}
                      >
                        Tải lại dữ liệu on-chain
                      </MenuItem>
                      {walletExplorerUrl && (
                        <MenuItem
                          as="a"
                          href={walletExplorerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          bg="transparent"
                          color="#83c3ff"
                          fontSize="sm"
                          borderRadius="10px"
                          _hover={{ bg: "#141414" }}
                        >
                          Xem ví trên Explorer ↗
                        </MenuItem>
                      )}
                    </MenuList>
                  </Menu>
                )}
              </Box>
            </Flex>
          </Container>
        </Box>

        {/* Main Content */}
        <Container
          maxW="1240px"
          px={{ base: 4, md: 6 }}
          pt={{ base: 5, md: 8 }}
          pb={{ base: "92px", lg: 10 }}
        >
          {networkError && (
            <NetworkErrorMessage
              message={networkError}
              dismiss={dismissNetworkError}
              action={networkErrorAction}
            />
          )}
          {rpcError && (
            <NetworkErrorMessage
              message={rpcError}
              dismiss={() => setRpcError("")}
              action={
                !CONFIG_ERROR
                  ? {
                      label: refreshingEvents ? "Đang tải..." : "Thử lại",
                      onClick: handleRefreshEvents,
                    }
                  : null
              }
            />
          )}
          {txBeingSent && (
            <WaitingForTransactionMessage
              txHash={txBeingSent}
              explorerUrl={pendingTxExplorerUrl}
            />
          )}
          {transactionError && (
            <TransactionErrorMessage
              message={getRpcErrorMessage(transactionError)}
              dismiss={dismissTransactionError}
            />
          )}

          <TabPanels>
            {/* Screen 1: Khám phá sự kiện */}
            <BuyTickets
              events={events}
              eventsLoading={eventsLoading}
              refreshingEvents={refreshingEvents}
              onRefreshEvents={handleRefreshEvents}
              currencySymbol={CURRENCY_SYMBOL}
              selectedAddress={selectedAddress}
              txBeingSent={txBeingSent}
              connectWallet={connectWallet}
              onSelectPurchase={handleSelectPurchase}
              onGoToOrganizer={() => setActiveTab(3)}
            />

            {/* Screen 2: Vé của tôi */}
            <MyTickets
              isActive={activeTab === 1}
              events={events}
              currencySymbol={CURRENCY_SYMBOL}
              selectedAddress={selectedAddress}
              pendingPurchase={pendingPurchase}
              onClearPendingPurchase={() => setPendingPurchase(null)}
              txBeingSent={txBeingSent}
              setTxBeingSent={setTxBeingSent}
              setTransactionError={setTransactionError}
              dismissTransactionError={dismissTransactionError}
              updateBalance={updateBalance}
              getEventsData={getEventsData}
              getSignerEventContract={getSignerEventContract}
              connectWallet={connectWallet}
              onTxSuccess={setTxSuccess}
            />

            {/* Screen 3: Soát vé (Gate) */}
            <EntryGate
              isActive={activeTab === 2}
              events={events}
              chainId={NETWORK_ID}
              selectedAddress={selectedAddress}
              txBeingSent={txBeingSent}
              setTxBeingSent={setTxBeingSent}
              dismissTransactionError={dismissTransactionError}
              updateBalance={updateBalance}
              getEventsData={getEventsData}
              connectWallet={connectWallet}
            />

            {/* Screen 4: Ban tổ chức */}
            <TabPanel p={0}>
              {!selectedAddress ? (
                <Box
                  maxW="520px"
                  mx="auto"
                  mt={{ base: 4, md: 8 }}
                  p={{ base: 6, md: 8 }}
                  bg="#0c0c0c"
                  border="1px solid"
                  borderColor="#202020"
                  borderRadius="16px"
                  textAlign="center"
                >
                  <Text fontSize="xl" fontWeight="700" mb={2}>
                    Khu vực Ban tổ chức
                  </Text>
                  <Text fontSize="sm" color="#acacac" mb={6}>
                    Kết nối ví MetaMask của bạn trên mạng {NETWORK_NAME} để tạo
                    sự kiện mới, mở bán vé, cấp quyền nhân viên soát vé và rút
                    doanh thu.
                  </Text>
                  <Button
                    w={{ base: "full", sm: "auto" }}
                    h="44px"
                    bg="#83c3ff"
                    color="#000000"
                    fontWeight="700"
                    borderRadius="12px"
                    px={6}
                    _hover={{ bg: "#a2d3ff" }}
                    onClick={connectWallet}
                  >
                    Connect Wallet
                  </Button>
                </Box>
              ) : (
                <Box>
                  <CreateEvent
                    eventCreator={eventCreator}
                    currencySymbol={CURRENCY_SYMBOL}
                    txBeingSent={txBeingSent}
                    setTxBeingSent={setTxBeingSent}
                    setTransactionError={setTransactionError}
                    dismissTransactionError={dismissTransactionError}
                    updateBalance={updateBalance}
                    getEventsData={getEventsData}
                    onTxSuccess={setTxSuccess}
                  />
                  <Box mt={{ base: 8, md: 10 }}>
                    <MyEvents
                      events={events}
                      currencySymbol={CURRENCY_SYMBOL}
                      chainId={NETWORK_ID}
                      selectedAddress={selectedAddress}
                      txBeingSent={txBeingSent}
                      setTxBeingSent={setTxBeingSent}
                      setTransactionError={setTransactionError}
                      dismissTransactionError={dismissTransactionError}
                      updateBalance={updateBalance}
                      getEventsData={getEventsData}
                      onTxSuccess={setTxSuccess}
                    />
                  </Box>
                </Box>
              )}
            </TabPanel>
          </TabPanels>
        </Container>
      </Tabs>

      {/* Mobile & Tablet Fixed Bottom Navigation Bar */}
      <Box
        as="nav"
        aria-label="Điều hướng chính"
        display={{ base: "flex", lg: "none" }}
        position="fixed"
        bottom={0}
        left={0}
        right={0}
        zIndex={110}
        bg="rgba(12, 12, 12, 0.94)"
        backdropFilter="blur(14px)"
        borderTop="1px solid"
        borderColor="#202020"
        px={2}
        pt={1.5}
        pb="calc(6px + env(safe-area-inset-bottom))"
      >
        {navTabs.map((item, idx) => {
          const isActive = activeTab === idx;
          return (
            <Button
              key={item.label}
              type="button"
              variant="unstyled"
              flex={1}
              h="auto"
              minH="52px"
              py={1.5}
              px={1}
              borderRadius="12px"
              bg={isActive ? "rgba(131, 195, 255, 0.1)" : "transparent"}
              display="flex"
              flexDirection="column"
              alignItems="center"
              justifyContent="center"
              gap="4px"
              position="relative"
              onClick={() => setActiveTab(idx)}
            >
              <Box position="relative">
                <NavIcon kind={item.icon} active={isActive} />
                {item.hasPending && (
                  <Box
                    position="absolute"
                    top="-2px"
                    right="-4px"
                    w="8px"
                    h="8px"
                    borderRadius="9999px"
                    bg="#10B981"
                    border="1.5px solid #0c0c0c"
                  />
                )}
              </Box>
              <Text
                fontSize="11px"
                lineHeight="14px"
                fontWeight={isActive ? "700" : "500"}
                color={isActive ? "#83c3ff" : "#acacac"}
                noOfLines={1}
              >
                {item.mobileLabel}
              </Text>
            </Button>
          );
        })}
      </Box>

      {/* Subtle desktop refresh indicator if needed */}
      {refreshingEvents && !eventsLoading && (
        <Flex
          display={{ base: "none", lg: "flex" }}
          position="fixed"
          bottom={5}
          right={5}
          zIndex={90}
          align="center"
          gap={2}
          px={3.5}
          py={2}
          bg="#0c0c0c"
          border="1px solid"
          borderColor="#202020"
          borderRadius="9999px"
        >
          <Spinner size="xs" color="#83c3ff" />
          <Text fontSize="xs" color="#acacac">
            Đang cập nhật dữ liệu...
          </Text>
        </Flex>
      )}

      <TxSuccessModal
        isOpen={!!txSuccess}
        onClose={() => setTxSuccess(null)}
        title={txSuccess?.title}
        message={txSuccess?.message}
        eventName={txSuccess?.eventName}
        tokenId={txSuccess?.tokenId}
        txHash={txSuccess?.txHash}
        explorerUrl={successTxExplorerUrl}
      />
    </Box>
  );
}
