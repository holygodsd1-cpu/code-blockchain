// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract EventTicket is ERC721, Ownable {
    uint256 public nextEventId;
    uint256 public nextTokenId;

    struct EventInfo {
        string name;
        uint256 totalTickets;
        uint256 sold;
    }

    struct TicketInfo {
        uint256 eventId;
        bool checkedIn;
    }

    mapping(uint256 => EventInfo) public events;
    mapping(uint256 => TicketInfo) public tickets;

    constructor()
    ERC721("Event Ticket", "ETK")
    Ownable(msg.sender)
{}

    ///  Tạo sự kiện
    function createEvent(string calldata name, uint256 totalTickets)
        external
        onlyOwner
    {
        events[nextEventId] = EventInfo(name, totalTickets, 0);
        nextEventId++;
    }

    ///  Mint vé
    function mintTicket(uint256 eventId) external {
        EventInfo storage e = events[eventId];
        require(e.sold < e.totalTickets, "Sold out");

        uint256 tokenId = nextTokenId++;
        e.sold++;

        _safeMint(msg.sender, tokenId);
        tickets[tokenId] = TicketInfo(eventId, false);
    }

    ///  Check-in bằng tokenId
    function checkIn(uint256 tokenId) external {
        require(ownerOf(tokenId) == msg.sender, "Not owner");
        require(!tickets[tokenId].checkedIn, "Already checked in");

        tickets[tokenId].checkedIn = true;
    }
}
