import React, { useMemo, useState } from "react";
import {
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  Image,
  Input,
  InputGroup,
  InputLeftElement,
  SimpleGrid,
  Spinner,
  TabPanel,
  Text,
  VStack,
} from "@chakra-ui/react";
import { getEventCover } from "../../utils/eventCover";

function shortenAddress(address) {
  if (!address || address.length < 10) return address || "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export function BuyTickets({
  events,
  eventsLoading,
  refreshingEvents,
  onRefreshEvents,
  currencySymbol = "ETH",
  selectedAddress,
  txBeingSent,
  connectWallet,
  onSelectPurchase,
  onGoToOrganizer,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const activeEvents = useMemo(
    () => (events || []).filter((e) => e.stage === 1),
    [events]
  );

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeEvents.filter((e) => {
      if (onlyAvailable && e.numTicketsLeft === 0) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.symbol.toLowerCase().includes(q) ||
        e.contractAddress.toLowerCase().includes(q)
      );
    });
  }, [activeEvents, searchQuery, onlyAvailable]);

  async function handleBuyClick(eventItem) {
    if (!selectedAddress) {
      const addr = await connectWallet();
      if (!addr) return;
    }
    onSelectPurchase(eventItem);
  }

  return (
    <TabPanel p={0}>
      <Flex
        justify="space-between"
        align={{ base: "start", md: "end" }}
        direction={{ base: "column", md: "row" }}
        gap={4}
        mb={{ base: 5, md: 6 }}
      >
        <Box>
          <Heading fontSize={{ base: "2xl", md: "3xl" }} fontWeight="700">
            Khám phá sự kiện
          </Heading>
          <Text color="#acacac" mt={1.5} fontSize="sm">
            Chọn sự kiện đang mở bán để sở hữu vé NFT ERC-721 chính chủ trên ví MetaMask.
          </Text>
        </Box>
        <HStack spacing={2.5} flexWrap="wrap">
          <Badge
            px={3}
            py={1.5}
            borderRadius="9999px"
            bg="#0c0c0c"
            border="1px solid"
            borderColor="#202020"
            color="#83c3ff"
            fontFamily="mono"
            textTransform="none"
          >
            {activeEvents.length} sự kiện đang mở bán
          </Badge>
          {onRefreshEvents && (
            <Button
              size="sm"
              h="32px"
              px={3}
              borderRadius="9999px"
              bg="#0c0c0c"
              color="#acacac"
              border="1px solid"
              borderColor="#202020"
              fontSize="xs"
              isLoading={refreshingEvents}
              loadingText="Đang tải"
              _hover={{ color: "#ffffff", borderColor: "#83c3ff" }}
              onClick={onRefreshEvents}
            >
              Làm mới
            </Button>
          )}
        </HStack>
      </Flex>

      {/* OpenSea-style Marketplace Search & Filter Bar */}
      {!eventsLoading && activeEvents.length > 0 && (
        <Flex
          direction={{ base: "column", sm: "row" }}
          gap={3}
          mb={6}
          align={{ base: "stretch", sm: "center" }}
          justify="space-between"
        >
          <InputGroup maxW={{ base: "full", sm: "380px" }}>
            <InputLeftElement pointerEvents="none" h="42px">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8B949E"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </InputLeftElement>
            <Input
              aria-label="Tìm kiếm sự kiện"
              placeholder="Tìm theo tên hoặc ký hiệu sự kiện..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              h="42px"
              bg="#0c0c0c"
              border="1px solid"
              borderColor="#202020"
              borderRadius="12px"
              color="#ffffff"
              fontSize="sm"
              _placeholder={{ color: "#8B949E" }}
              _focus={{
                borderColor: "#83c3ff",
                boxShadow: "0 0 0 1px #83c3ff",
              }}
            />
          </InputGroup>

          <HStack spacing={2}>
            <Button
              size="sm"
              h="38px"
              px={4}
              borderRadius="9999px"
              bg={!onlyAvailable ? "#83c3ff" : "#0c0c0c"}
              color={!onlyAvailable ? "#000000" : "#acacac"}
              border="1px solid"
              borderColor={!onlyAvailable ? "#83c3ff" : "#202020"}
              fontWeight="600"
              _hover={
                !onlyAvailable
                  ? { bg: "#a2d3ff" }
                  : { borderColor: "#83c3ff", color: "#ffffff" }
              }
              onClick={() => setOnlyAvailable(false)}
            >
              Tất cả ({activeEvents.length})
            </Button>
            <Button
              size="sm"
              h="38px"
              px={4}
              borderRadius="9999px"
              bg={onlyAvailable ? "#83c3ff" : "#0c0c0c"}
              color={onlyAvailable ? "#000000" : "#acacac"}
              border="1px solid"
              borderColor={onlyAvailable ? "#83c3ff" : "#202020"}
              fontWeight="600"
              _hover={
                onlyAvailable
                  ? { bg: "#a2d3ff" }
                  : { borderColor: "#83c3ff", color: "#ffffff" }
              }
              onClick={() => setOnlyAvailable(true)}
            >
              Còn vé
            </Button>
          </HStack>
        </Flex>
      )}

      {eventsLoading ? (
        <Flex justify="center" align="center" py={16} gap={3}>
          <Spinner color="#83c3ff" />
          <Text color="#acacac" fontSize={{ base: "sm", md: "md" }}>
            Đang tải danh sách sự kiện từ Blockchain...
          </Text>
        </Flex>
      ) : activeEvents.length === 0 ? (
        <Box
          p={{ base: 6, md: 10 }}
          bg="#0c0c0c"
          border="1px solid"
          borderColor="#202020"
          borderRadius="16px"
          textAlign="center"
        >
          <Text fontSize="lg" fontWeight="600" mb={2}>
            Chưa có sự kiện nào đang mở bán (Active)
          </Text>
          <Text fontSize="sm" color="#acacac" mb={6}>
            Ban tổ chức cần tạo sự kiện mới và chuyển trạng thái sang Active trong mục Ban tổ chức.
          </Text>
          <Button
            w={{ base: "full", sm: "auto" }}
            h="44px"
            bg="#83c3ff"
            color="#000000"
            fontWeight="700"
            borderRadius="12px"
            _hover={{ bg: "#a2d3ff" }}
            onClick={onGoToOrganizer}
          >
            Đi tới Ban tổ chức
          </Button>
        </Box>
      ) : filteredEvents.length === 0 ? (
        <Box
          p={10}
          bg="#0c0c0c"
          border="1px solid"
          borderColor="#202020"
          borderRadius="16px"
          textAlign="center"
        >
          <Text fontSize="md" color="#acacac">
            Không tìm thấy sự kiện phù hợp với bộ lọc hiện tại.
          </Text>
        </Box>
      ) : (
        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={{ base: 4, md: 6 }}>
          {filteredEvents.map((eventItem, index) => {
            const soldOut = eventItem.numTicketsLeft === 0;
            const coverSrc = getEventCover(eventItem.contractAddress, index);

            return (
              <Box
                key={eventItem.contractAddress}
                role="group"
                position="relative"
                overflow="hidden"
                bg="#0c0c0c"
                border="1px solid"
                borderColor="#202020"
                borderRadius="16px"
                transition="all 250ms cubic-bezier(0.16, 1, 0.3, 1)"
                _hover={{
                  transform: { base: "none", md: "translateY(-4px)" },
                  borderColor: "#83c3ff",
                  boxShadow: "0 14px 32px rgba(131, 195, 255, 0.14)",
                }}
              >
                {/* OpenSea Artwork Media Header (200px clean cover) */}
                <Box
                  position="relative"
                  h={{ base: "160px", md: "200px" }}
                  overflow="hidden"
                  bg="#141414"
                  borderBottom="1px solid"
                  borderColor="#202020"
                >
                  <Image
                    src={coverSrc}
                    alt={`${eventItem.name} cover`}
                    loading="lazy"
                    w="100%"
                    h="100%"
                    objectFit="cover"
                    transition="transform 300ms ease"
                    _groupHover={{ transform: { base: "none", md: "scale(1.06)" } }}
                  />
                  <Box
                    position="absolute"
                    inset={0}
                    bgGradient="linear(180deg, rgba(12,12,12,0.35) 0%, rgba(12,12,12,0.92) 100%)"
                  />
                  <Flex
                    position="relative"
                    zIndex={1}
                    h="100%"
                    p={{ base: 4, sm: 5 }}
                    direction="column"
                    justify="space-between"
                  >
                    <HStack justify="space-between">
                      <Badge
                        px={2.5}
                        py={1}
                        borderRadius="9999px"
                        bg="rgba(12, 12, 12, 0.78)"
                        backdropFilter="blur(6px)"
                        border="1px solid"
                        borderColor="#202020"
                        color="#ffffff"
                        fontFamily="mono"
                        fontSize="xs"
                      >
                        {eventItem.symbol}
                      </Badge>
                      <Badge
                        px={2.5}
                        py={1}
                        borderRadius="9999px"
                        bg={
                          soldOut
                            ? "rgba(244, 63, 94, 0.2)"
                            : "rgba(16, 185, 129, 0.2)"
                        }
                        backdropFilter="blur(6px)"
                        border="1px solid"
                        borderColor={soldOut ? "#F43F5E" : "#10B981"}
                        color={soldOut ? "#F43F5E" : "#10B981"}
                        fontSize="xs"
                        textTransform="none"
                      >
                        {soldOut ? "Sold Out" : "Active"}
                      </Badge>
                    </HStack>

                    <Text fontFamily="mono" fontSize="xs" color="#acacac">
                      {shortenAddress(eventItem.contractAddress)}
                    </Text>
                  </Flex>
                </Box>

                {/* Compact OpenSea Card Body (zero dead bottom gap) */}
                <VStack align="stretch" spacing={{ base: 3, sm: 3.5 }} p={{ base: 4, sm: 5 }}>
                  <Box>
                    <Text
                      fontSize={{ base: "lg", sm: "xl" }}
                      fontWeight="700"
                      color="#ffffff"
                      isTruncated
                    >
                      {eventItem.name}
                    </Text>
                    <Text fontSize="xs" color="#acacac" fontFamily="mono" mt={0.5}>
                      ERC-721 Pass • {eventItem.symbol}
                    </Text>
                  </Box>

                  <HStack
                    justify="space-between"
                    pt={3}
                    borderTop="1px solid"
                    borderColor="#202020"
                  >
                    <Box>
                      <Text fontSize="xs" color="#acacac">
                        Giá vé
                      </Text>
                      <Text
                        fontSize={{ base: "md", sm: "lg" }}
                        fontWeight="700"
                        fontFamily="mono"
                        color="#ffffff"
                      >
                        {eventItem.priceEth} {currencySymbol}
                      </Text>
                    </Box>
                    <Box textAlign="right">
                      <Text fontSize="xs" color="#acacac">
                        Vé còn lại
                      </Text>
                      <Text
                        fontSize="md"
                        fontWeight="600"
                        fontFamily="mono"
                        color={soldOut ? "#F43F5E" : "#83c3ff"}
                      >
                        {eventItem.numTicketsLeft}/{eventItem.numTickets}
                      </Text>
                    </Box>
                  </HStack>
                </VStack>

                {/* Iconic OpenSea Flush Bottom Slide-up Buy Drawer (always visible on mobile) */}
                <Box
                  position={{ base: "relative", md: "absolute" }}
                  left={0}
                  right={0}
                  bottom={0}
                  transform={{ base: "translateY(0)", md: "translateY(100%)" }}
                  transition="transform 250ms cubic-bezier(0.16, 1, 0.3, 1)"
                  _groupHover={{ transform: "translateY(0)" }}
                  _groupFocusWithin={{ transform: "translateY(0)" }}
                >
                  <Button
                    w="full"
                    h="48px"
                    bg="#83c3ff"
                    color="#000000"
                    fontWeight="700"
                    fontSize="sm"
                    borderRadius="0"
                    isDisabled={soldOut || !!txBeingSent}
                    _hover={{ bg: "#a2d3ff" }}
                    onClick={() => handleBuyClick(eventItem)}
                  >
                    {soldOut
                      ? "Hết vé"
                      : selectedAddress
                      ? "Mua vé ngay"
                      : "Connect Wallet để mua"}
                  </Button>
                </Box>
              </Box>
            );
          })}
        </SimpleGrid>
      )}
    </TabPanel>
  );
}
