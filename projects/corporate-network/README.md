# Corporate Network

A small company network built in **Cisco Packet Tracer**: one router, a core switch and three department switches, each on its own VLAN.

**Skills:** Cisco Packet Tracer · VLANs · Inter-VLAN Routing (router-on-a-stick) · 802.1Q Trunking

📄 [Read the full report on my portfolio](https://yahirpb-it-portfolio.netlify.app/projects/corporate-network/index.html)

## Files in this folder

| File | What it is |
|---|---|
| [`corporate-network.pkt`](corporate-network.pkt) | The Packet Tracer project. Download it and open it in Cisco Packet Tracer. |
| [`corporate-network-diagram.svg`](corporate-network-diagram.svg) | Network diagram (made in draw.io). |
| [`index.html`](index.html) | The report page shown on the website. |

## Network diagram

![Router connected to a core switch, which connects to the Finance (VLAN 10), IT (VLAN 20) and Sales (VLAN 30) switches](corporate-network-diagram.svg)

## Network layout

| Device | Role |
|---|---|
| Router | Routes traffic between the VLANs. Port g0/0 is split into one sub-interface per VLAN. |
| Core switch | Connects the router and all three department switches through trunk links. |
| Finance switch | VLAN 10 |
| IT switch | VLAN 20 |
| Sales switch | VLAN 30 |

## Goals

- Separate each department onto its own VLAN
- Let the departments reach each other through inter-VLAN routing
- Carry traffic for every VLAN between switches using trunk links

## How it works

1. **Sub-interfaces on the router.** Each sub-interface is named after its VLAN, so `g0/0.10` belongs to VLAN 10. One router port acts as the gateway for every VLAN without changing g0/0 itself.
2. **802.1Q encapsulation.** `encapsulation dot1q 10` tells the sub-interface to handle all traffic tagged for VLAN 10. Giving it an IP address makes it the default gateway for that VLAN, so each VLAN becomes its own network.
3. **Trunk links.** Trunk ports carry traffic for all VLANs over a single link. The router sends traffic to each VLAN through the core switch, and the core switch passes it on to the right department.

```
interface g0/0.10
 encapsulation dot1q 10
 ip address <VLAN 10 gateway> <subnet mask>
```

## Challenges

- At first I didn't understand how encapsulation worked, and I kept typing `dot1q` incorrectly. Reviewing my homework and doing more research helped me understand how the `encapsulation` command and the `g0/0.##` sub-interfaces give each VLAN its own network.
- I configured trunking on the wrong ports and kept getting errors. Running `show interfaces trunk` showed the trunk was on a FastEthernet port instead of the Gigabit port, and fixing that solved it.

## Outcomes

- Understanding of how router sub-interfaces and 802.1Q encapsulation enable inter-VLAN routing
- Knowledge of how trunk links carry multiple VLANs between switches and the router
- Practice troubleshooting with `show` commands

## Next steps

Learn access control lists (ACLs) and port security, and use them in another project.
