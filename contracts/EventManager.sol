// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract EventManager {
    struct EventInfo {
        string name;
        uint256 maxTickets;
        bool active;
    }

    struct Ticket {
        uint256 eventId;
        address owner;
        bool checkedIn;
    }

    uint256 public eventCount;
    uint256 public ticketCount;

    mapping(uint256 => EventInfo) public events;
    mapping(uint256 => Ticket) public tickets;
    mapping(address => bool) public admins;

    event EventCreated(uint256 indexed eventId, string name);
    event TicketMinted(uint256 indexed ticketId, uint256 indexed eventId, address owner);
    event CheckedIn(uint256 indexed ticketId);
    event AdminAdded(address admin);

    modifier onlyAdmin() {
        require(admins[msg.sender], "Not admin");
        _;
    }

    constructor() {
        admins[msg.sender] = true;
    }

    /* ---------------- ADMIN ---------------- */

    function addAdmin(address user) external onlyAdmin {
        admins[user] = true;
        emit AdminAdded(user);
    }

    /* ---------------- EVENT ---------------- */

    function createEvent(
        string memory name,
        uint256 maxTickets
    ) external onlyAdmin {
        events[eventCount] = EventInfo({
            name: name,
            maxTickets: maxTickets,
            active: true
        });

        emit EventCreated(eventCount, name);
        eventCount++;
    }

    /* ---------------- TICKET ---------------- */

    function mintTicket(uint256 eventId, address to) external onlyAdmin {
        EventInfo memory ev = events[eventId];
        require(ev.active, "Event not active");

        tickets[ticketCount] = Ticket({
            eventId: eventId,
            owner: to,
            checkedIn: false
        });

        emit TicketMinted(ticketCount, eventId, to);
        ticketCount++;
    }

    function checkIn(uint256 ticketId) external onlyAdmin {
        Ticket storage ticket = tickets[ticketId];

        require(ticket.owner != address(0), "Ticket not exist");
        require(!ticket.checkedIn, "Already checked in");

        ticket.checkedIn = true;
        emit CheckedIn(ticketId);
    }
}
