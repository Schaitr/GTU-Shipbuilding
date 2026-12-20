import {css, html, LitElement} from 'lit';
import {customElement, property} from 'lit/decorators.js';

const prices = {
	STS: 145_000,
	FFC: 330_000,
	MFE: 90_000,
	SFE: 55_000,
	LFE: 160_000,
	GEN: 200_000,
	AHP: 12_000,
	AWH: 18_000,
	BHP: 5_000,
	BWH: 9_000,
	HHP: 10_000,
	LHP: 5_000,
	RHP: 7_000,
	HCB: 3_800_000,
	LCB: 650_000,
	LFL: 400_000,
	LSL: 400_000,
	MCB: 350_000,
	MFL: 200_000,
	MSL: 230_000,
	SCB: 100_000,
	SFL: 100_000,
	SSL: 50_000,
	TCB: 25_000,
	VCB: 750_000,
	VSC: 40_000,
	WCB: 700_000,
	AEN: 2_250_000,
	ENG: 970_000,
	FSE: 1_000_000,
	HPR: 1_500_000,
	HTE: 4_200_000,
	HYR: 3_000_000,
	QCR: 1_200_000,
	RCT: 1_000_000,
	AGS: 480_000,
	APT: 45_000,
	ARP: 8_000,
	BGS: 180_000,
	BPT: 9_900,
	BRP: 5_000,
	SRP: 9_000,
	BR1: 800_000,
	BR2: 950_000,
	BRS: 600_000,
	CQL: 1_800_000,
	CQM: 1_300_000,
	CQS: 1_200_000,
	CQT: 450_000,
	RDL: 1_300_000,
	RDS: 750_000,
	SSC: 650,
} as const;

const ships: Kit[] = [
	{
		name: 'Enhanced large transport',
		img: 'enhanced_large_transport.jpg',
		description: "In addition to providing logistical flexibility, the Enhanced Large Transport comes with Fuel-saving Engines and a \"Flash-charge\" FTL drive for faster galactic travel. Larger FTL and STL fuel tanks extend your range before having to refuel. Your travel time will also be reduced as the lighter hull plates result in a less overall mass and faster ship speeds.",
		components: {
			LHP: 94,
			BR1: 1,
			CQM: 1,
			FSE: 1,
			FFC: 1,
			LCB: 1,
			LFE: 2,
			MFE: 2,
			LFL: 1,
			QCR: 1,
			SFE: 1,
			SSC: 128,
			MSL: 1,
		}
	},
	{
		name: 'Expedition large transport',
		img: 'expedition_large_transport.jpg',
		components: {
			BR1: 1,
			CQL: 1,
			FFC: 1,
			FSE: 1,
			LCB: 1,
			LFE: 2,
			LFL: 1,
			LSL: 1,
			MFE: 3,
			QCR: 1,
			RDL: 1,
			RHP: 100,
			SFE: 1,
			SSC: 142,
			STS: 1,
		}
	},
	{
		name: 'Standard large transport',
		img: 'standard_large_transport.jpg',
		description: "The standard large transport is built with flexibility in cargo types in mind, whether you intend to move large quantities of H2O or denser cargoes. Being equipped with Basic Hull Plates simplify your repairs.",
		components: {
			BHP: 90,
			BR1: 1,
			CQM: 1,
			ENG: 1,
			FFC: 1,
			LCB: 1,
			LFE: 2,
			MFE: 1,
			SFL: 1,
			RCT: 1,
			SFE: 2,
			SSC: 121,
			SSL: 1,
		}
	},
	{
		name: 'Enhanced heavy freighter',
		img: 'enhanced_heavy_freighter.jpg',
		description: "In addition to being the most efficient for hauling dense cargoes, the Enhanced Heavy Freighter comes with Fuel-saving Engines and a \"Flash-charge\" FTL drive for faster galactic travel. Larger FTL and STL fuel tanks extend your range before having to refuel. Your travel time will also be reduced as the lighter hull plates result in a less overall mass and faster ship speeds.",
		components: {
			LHP: 68,
			BR1: 1,
			CQS: 1,
			FSE: 1,
			FFC: 1,
			LFE: 1,
			MFE: 2,
			LFL: 1,
			QCR: 1,
			SFE: 1,
			SSC: 78,
			MSL: 1,
			WCB: 1,
		}
	},
	{
		name: 'Standard heavy freighter',
		img: 'standard_heavy_freighter.jpg',
		description: "Heavy freighters are the most efficient for hauling dense metals and ores around the galaxy. Being equipped with Basic Hull Plates simplify your repairs.",
		components: {
			BHP: 64,
			BR1: 1,
			CQS: 1,
			ENG: 1,
			FFC: 1,
			LFE: 1,
			MFE: 1,
			SFL: 1,
			RCT: 1,
			SFE: 2,
			SSC: 71,
			SSL: 1,
			WCB: 1,
		}
	},
	{
		name: 'Enhanced BEAST',
		img: 'enhanced_beast.jpg',
		description: "This enhanced BEAST comes equipped with Advanced STL engines and High-powered FTL drives, making it much faster than a normal BEAST. To protect its crew and more precious cargoes, the hull is equipped with Advanced Hull Plates.",
		components: {
			AEN: 1,
			AHP: 159,
			BR2: 1,
			CQL: 1,
			FFC: 1,
			HCB: 1,
			HPR: 1,
			LFE: 5,
			LFL: 1,
			MFE: 2,
			MSL: 1,
			SFE: 2,
			SSC: 284,
		}
	},
	{
		name: 'Standard BEAST',
		img: 'standard_beast.jpg',
		description: "The BEAST provides the same flexibility in cargo types of a large transport but more than doubles the carrying capacity. To overcome the vast inertia of carrying so much cargo while still making its voyages economic, the BEAST is equipped with Fuel-saving Engines and \"Flash-charge\" FTL drives. Large FTL and medium STL fuel tanks provide enough fuel to power this massive BEAST. Being equipped with Basic Hull Plates simplify your repairs.",
		components: {
			BHP: 157,
			BR1: 1,
			CQL: 1,
			FFC: 1,
			FSE: 1,
			HCB: 1,
			LFE: 5,
			LFL: 1,
			MFE: 2,
			MSL: 1,
			QCR: 1,
			SFE: 1,
			SSC: 278,
		}
	},
	{
		name: 'Firefly FTL courier',
		img: 'firefly_ftl_courier.jpg',
		description: "Sometimes small packages need to get places fast. The Firefly FTL courier is designed to move small cargoes over any distance at mind-blowing speeds. With Fuel-efficient STL engines, \"Flash-charge\" FTL drives and Advanced High-G Seats, the Firefly will get important packages to any destination faster than any other production FTL ships. Advanced Hull Plates provide some protection for the crew, though that may not be the most important consideration when packages need to be delivered urgently.",
		components: {
			AGS: 1,
			BR1: 1,
			CQT: 1,
			FFC: 1,
			FSE: 1,
			LFL: 1,
			MFE: 2,
			QCR: 1,
			RHP: 34,
			SFE: 1,
			SSC: 27,
			SSL: 1,
			TCB: 1,
		}
	},
	{
		name: 'Voyager deep space explorer',
		img: 'voyager_deep_space_explorer.jpg',
		components: {
			BR1: 1,
			CQT: 1,
			FFC: 1,
			FSE: 1,
			LFL: 1,
			LHP: 34,
			MFE: 2,
			QCR: 1,
			RDL: 1,
			SFE: 1,
			SSC: 27,
			SSL: 1,
			STS: 1,
			TCB: 1,
		}
	},
	{
		name: 'STL-only courier shuttle',
		img: 'stl-only_courier_shuttle.jpg',
		description: "Equipped with Fuel-efficient STL Engines and Advanced High-G Seats, this high speed STL-only courier shuttle is designed to quickly move cargo within the same system. The Advanced Hull Plates add protection against in-system micrometeoroids.",
		components: {
			AGS: 1,
			BRS: 1,
			CQT: 1,
			FSE: 1,
			RHP: 43,
			SCB: 1,
			SSC: 40,
			SSL: 1,
		}
	},
	{
		name: 'STL-only economy shuttle',
		img: 'stl-only_economy_shuttle.jpg',
		description: "This ship is equipped with a Glass-based Engine and can only shift cargo within the same system, but is the cheapest ship offered. While slow, it is a good addition to any new fleets and frees up your FTL-capable ships for galactic trading voyages.",
		components: {
			BRS: 1,
			CQT: 1,
			GEN: 1,
			LHP: 43,
			SCB: 1,
			SSC: 40,
			SSL: 1,
		}
	},
	{
		name: "Enhanced Gas Carrier",
		img: "Enhanced Gas Carrier.jpg",
		description: "Besides being good at hauling light gases, the Enhanced Gas Carrier comes with Fuel-saving Engines and a \"Flash-charge\" FTL drive for faster galactic travel. Larger FTL and STL fuel tanks extend your range before having to refuel. Your travel time will also be reduced as the lighter hull plates result in a less overall mass and faster ship speeds.",
		components: {FFC: 1, FSE: 1, LFE: 3, MFE: 2, QCR: 1, SFE: 1, VCB: 1, MSL: 1, LFL: 1, LHP: 117, SSC: 178, BR1: 1, CQL: 1}
	},
	{
		name: "Standard Gas Carrier",
		img: "Standard Gas Carrier.jpg",
		description: "Gas carriers make hauling gases like Helium or Hydrogen in large quantities easy. Being equipped with Basic Hull Plates simplify your repairs.",
		components: {FFC: 1, ENG: 1, LFE: 3, MFE: 1, RCT: 1, SFE: 2, VCB: 1, SSL: 1, SFL: 1, BHP: 114, SSC: 171, BR1: 1, CQL: 1}
	},
	{
		name: "STL-only Gateway Large Transport",
		img: "[STL-only] Gateway Large Transport.jpg",
		description: "Based on a standard large transport build with fuel-saving STL engines but without the FTL engines or fuel tanks, the Gateway Large Transport specialises in moving cargoes through gateways or within the same system.",
		components: {FSE: 1, LCB: 1, SSL: 1, BHP: 87, SSC: 115, BRS: 1, CQM: 1}
	},
	{
		name: "STL-only Gateway Heavy Freighter",
		img: "[STL-only] Gateway Heavy Freighter.jpg",
		description: "Based on a standard heavy freighter build with fuel-saving STL engines but without the FTL engines or fuel tanks, the Gateway Heavy Freighter specialises in moving cargoes through gateways or within the same system.",
		components: {FSE: 1, WCB: 1, SSL: 1, BHP: 60, SSC: 65, BRS: 1, CQS: 1}
	},
	{
		name: "STL-only Gateway BEAST",
		img: "[STL-only] Gateway BEAST.jpg",
		description: "Based on a standard BEAST with fuel-saving STL engines but without the FTL engines or fuel tanks, the Gateway BEAST specialises in moving cargoes through gateways or within the same system.",
		components: {FSE: 1, HCB: 1, SSL: 1, BHP: 152, SSC: 265, BRS: 1, CQL: 1}
	}
];
const upgrades: Kit[] = [
	{
		name: 'WCB starter ship upgrade',
		img: 'wcb_upgrade.jpg',
		components: {
			BHP: 16,
			LFE: 1,
			SSC: 25,
			WCB: 1,
		}
	},
	{
		name: 'MCB starter ship upgrade',
		img: 'mcb_upgrade.jpg',
		components: {
			BHP: 16,
			LFE: 1,
			MCB: 1,
			SSC: 25,
		}
	},
	{
		name: 'LCB starter ship upgrade',
		img: 'lcb_upgrade.jpg',
		components: {
			BHP: 42,
			CQM: 1,
			LFE: 2,
			LCB: 1,
			SSC: 75,
		}
	},
]

interface Kit {
	name: string,
	img: string,
	description?: string,
	components: Partial<Record<keyof typeof prices, number>>
}

const fmt = new Intl.NumberFormat(undefined, {maximumFractionDigits: 0});

@customElement('gtu-table')
export class GTUTable extends LitElement {
	@property({attribute: false})
	count: Map<keyof typeof prices, number> = new Map();

	protected updated(changedProperties: Map<string, any>) {
		if (!changedProperties.has('count'))
			return;
		if (this.count.size)
			history.pushState({}, '', '#' + [...this.count.entries().map(([k, v]) => `${k}=${v}`)].join('&'));
		else
			history.pushState({}, '', location.pathname);
	}

	protected render() {
		const total = this.count.entries().reduce((acc, [ticker, count]) => acc + (count * prices[ticker]), 0);
		return html`
		<h2>Ship kits</h2>
		<section>
			${ships.map((upgrade) => this.renderKit(upgrade))}
		</section>
		<h2>Upgrade kits</h2>
		<section>
			${upgrades.map((upgrade) => this.renderKit(upgrade))}
		</section>
		<div class="information-actions">
			<button type="button" @click=${this.addToOrder}>Add selected components to Order</button>
			<button type="button" @click=${this.resetAll}>Reset all</button>
		</div>
		<p class="selection-note">Select a ship kit or adjust component quantities below, then add your selections to the Order section.</p>
		<table>
			<thead>
				<tr>
					<th>component</th>
					<th>MSRP</th>
					<th>count</th>
					<th>cost</th>
				</tr>
			</thead>
			<tbody>
				${entries(prices).map(([ticker, price]) => this.renderRow(ticker, price, this.count.get(ticker)))}
				<tr>
					<td></td>
					<td></td>
					<td>total</td>
					<td>${fmt.format(total)}</td>
				</tr>
			</tbody>
		</table>
		`;
	}

	private renderKit(kit: Kit) {
		const total = entries(kit.components).reduce(
				(acc, [ticker, count]) => acc + (count! * prices[ticker]), 0);
		return html`
			<article @click=${() => this.onKitClick(kit)}>
				<h3>${kit.name}</h3>
				<b>$${fmt.format(total)}</b>
				<img src="imgs/${kit.img}" alt="${kit.name}">
				${kit.description ? html`<p class="kit-description">${kit.description}</p>` : ''}
			</article>
		`
	}

	private renderRow(ticker: keyof typeof prices, price: number, count: number | undefined) {
		return html`
		<tr>
			<td>${ticker}</td>
			<td>${fmt.format(price)}</td>
			<td><input type="number" .value=${count} min="0" @input="${(e: Event) => this.onInputChange(e, ticker)}"></td>
			<td>${count && fmt.format(count * price)}</td>
		</tr>
		`;
	}

	private onInputChange(e: Event, ticker: keyof typeof prices) {
		const input = e.target as HTMLInputElement;
		if (input.value === '') {
			this.count.delete(ticker);
			this.requestUpdate('count');
		} else if (!isNaN(input.valueAsNumber)) {
			this.count.set(ticker, input.valueAsNumber);
			this.requestUpdate('count');
		}
	}

	private onKitClick(upgrade: Kit) {
		for (const [ticker] of entries(prices))
			if (ticker in upgrade.components)
				this.count.set(ticker, upgrade.components[ticker]!);
			else
				this.count.delete(ticker);
		this.requestUpdate('count');
	}

	private addToOrder() {
		if (!this.count.size) {
			window.alert('Select a ship kit or at least one component first.');
			return;
		}
		window.dispatchEvent(new CustomEvent('gtu-add-to-order', {
			detail: {components: Object.fromEntries(this.count)},
		}));
		document.querySelector('#order')?.scrollIntoView({behavior: 'smooth'});
	}

	private resetAll() {
		this.count.clear();
		this.requestUpdate('count');
		window.dispatchEvent(new CustomEvent('gtu-reset-all'));
	}

	static styles = css`
		section {
			display: grid;
			grid-template-columns: 1fr 1fr 1fr;
			gap: 1em;
			margin: 1em 0;

			article {
				padding: 10px 12px;
				background-color: #1118;
				cursor: pointer;
				border: 1px solid #555;
				border-radius: 3px;
				transition: border-color 0.5s, background-color 0.5s;
				&:hover {
					border-color: #747;
					background-color: #111c;
				}

				h3 {
					margin: 0 0 0.5em;
				}
				.kit-description { margin: .75em 0 0; color: #bbb; line-height: 1.5; }

				img {
					display: block;
					width: 260px;
				}
			}
		}

		td {
			font-family: monospace;
			text-align: right;
			padding: 0 1em;
		}
		td:first-child {
			text-align: inherit;
			padding-left: 0;
		}
		td:last-child {
			padding-right: 0;
		}

		.information-actions { display: flex; flex-wrap: wrap; gap: .75em; margin: 1em 0 .5em; }
		.information-actions button { padding: .7em 1em; border: 1px solid #0af; border-radius: 4px; background: #123247; color: #eee; cursor: pointer; }
		.selection-note { color: #bbb; }
		input {
			background-color: #111;
			color: inherit;
			border: 1px solid #555;
			padding: 0.25em;
			width: 5em;
		}
	`;
}

const gtuTable = document.querySelector<GTUTable>('gtu-table')!;
if (document.location.hash.slice(1))
	for (const param of document.location.hash.slice(1).split('&')) {
		const [key, value] = param.split('=');
		gtuTable.count.set(key as keyof typeof prices, Number(value));
	};

function entries<T extends object>(obj: T) {
    return Object.entries(obj) as [keyof T, T[keyof T]][];
}


// Customer ordering interface. Configure this with the deployed HTTPS order API
// before enabling live submissions. The API must validate and store orders server-side.
const ORDER_API_URL = 'https://script.google.com/macros/s/AKfycbzSHzgvVKgs1c8wctG-Iotp2dbSvJ8vkkLx5UdgRv9XhgOCWbDaTfklGmZjTX-08yj5sg/exec';

@customElement('gtu-order')
class GTUOrder extends LitElement {
	@property() private mode: 'ship' | 'parts' | 'screenshot' = 'ship';
	@property() private selectedShip = '';
	@property() private quantities = new Map<keyof typeof prices, number>();
	@property() private shipQuantity = 1;
	@property() private screenshotQuantity = 1;
	@property() private message = '';
	@property() private orderIds: string[] = [];
	@property() private lookupMessage = '';
	@property() private lookupBusy = false;
	@property() private busy = false;

	private readonly handleAddToOrder = (event: Event) => {
		const detail = (event as CustomEvent<{components: Record<string, number>}>).detail;
		this.mode = 'parts';
		this.selectedShip = '';
		this.quantities = new Map(Object.entries(detail.components) as [keyof typeof prices, number][]);
		this.message = '';
		this.orderIds = [];
		this.requestUpdate();
	};

	private readonly handleResetAll = () => {
		this.mode = 'ship';
		this.selectedShip = '';
		this.quantities = new Map();
		this.shipQuantity = 1;
		this.screenshotQuantity = 1;
		this.message = '';
		this.orderIds = [];
		this.requestUpdate();
	};

	connectedCallback() {
		super.connectedCallback();
		window.addEventListener('gtu-add-to-order', this.handleAddToOrder);
		window.addEventListener('gtu-reset-all', this.handleResetAll);
	}

	disconnectedCallback() {
		window.removeEventListener('gtu-add-to-order', this.handleAddToOrder);
		window.removeEventListener('gtu-reset-all', this.handleResetAll);
		super.disconnectedCallback();
	}

	private get total() {
		return [...this.quantities.entries()].reduce((sum, [code, qty]) => sum + prices[code] * qty, 0);
	}

	private get grandTotal() {
		if (this.mode === 'screenshot') return null;
		return this.total * (this.mode === 'ship' ? this.shipQuantity : 1);
	}

	private chooseMode(mode: 'ship' | 'parts' | 'screenshot') {
		this.mode = mode;
		this.message = '';
		this.orderIds = [];
		this.requestUpdate();
	}

	private chooseShip(name: string) {
		this.selectedShip = name;
		const kit = [...ships, ...upgrades].find(item => item.name === name);
		this.quantities = new Map(Object.entries(kit?.components ?? {}) as [keyof typeof prices, number][]);
		this.requestUpdate();
	}

	private updateOrderQuantity(event: Event, mode: 'ship' | 'screenshot') {
		const input = event.target as HTMLInputElement;
		const quantity = Math.min(5, Math.max(1, Math.floor(input.valueAsNumber || 1)));
		if (mode === 'ship') this.shipQuantity = quantity;
		else this.screenshotQuantity = quantity;
		this.requestUpdate();
	}

	private updateQuantity(event: Event, code: keyof typeof prices) {
		const input = event.target as HTMLInputElement;
		const quantity = Math.max(0, Math.floor(input.valueAsNumber || 0));
		const next = new Map(this.quantities);
		if (quantity > 0) next.set(code, quantity);
		else next.delete(code);
		this.quantities = next;
		this.requestUpdate();
	}

	private async fileAsDataUrl(file: File): Promise<{name: string; type: string; data: string}> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve({name: file.name, type: file.type, data: String(reader.result).split(',')[1] ?? ''});
			reader.onerror = () => reject(new Error('Could not read an uploaded image.'));
			reader.readAsDataURL(file);
		});
	}

	private async submit(event: SubmitEvent) {
		event.preventDefault();
		this.message = '';
		this.orderIds = [];
		const form = event.currentTarget as HTMLFormElement;
		if (!form.reportValidity()) return;
		if (!ORDER_API_URL) {
			this.message = 'Online submission is not connected yet. Your details have not been sent or saved. Please try again once ordering is enabled.';
			return;
		}
		if (this.mode === 'ship' && !this.selectedShip) {
			this.message = 'Please select a pre-built ship.';
			return;
		}
		if (this.mode === 'parts' && this.quantities.size === 0) {
			this.message = 'Please select at least one component.';
			return;
		}
		const files = [...((form.elements.namedItem('buildImages') as HTMLInputElement | null)?.files ?? [])];
		if (this.mode === 'screenshot' && files.length === 0) {
			this.message = 'Please attach at least one screenshot of your desired build.';
			return;
		}
		if (files.some(file => !file.type.startsWith('image/'))) {
			this.message = 'Only image files can be uploaded.';
			return;
		}
		if (files.reduce((sum, file) => sum + file.size, 0) > 4 * 1024 * 1024) {
			this.message = 'Please keep the combined screenshot size at or below 4 MB.';
			return;
		}
		this.busy = true;
		try {
			const formData = new FormData(form);
			const orderCount = this.mode === 'ship' ? this.shipQuantity : this.mode === 'screenshot' ? this.screenshotQuantity : 1;
			const submittedIds: string[] = [];
			for (let i = 0; i < orderCount; i++) {
				const data = {
					username: String(formData.get('username') ?? '').trim(),
					companyCode: String(formData.get('companyCode') ?? '').trim(),
					discord: String(formData.get('discord') ?? '').trim(),
					currency: String(formData.get('currency') ?? ''),
					delivery: String(formData.get('delivery') ?? 'Moria Station (MOR)'),
					orderType: this.mode,
					shipName: this.mode === 'ship' ? this.selectedShip : '',
					components: this.mode === 'screenshot' ? {} : Object.fromEntries(this.quantities),
					remarks: String(formData.get('remarks') ?? '').trim(),
					images: await Promise.all(files.map(file => this.fileAsDataUrl(file))),
				};
				const response = await fetch(ORDER_API_URL, {
					method: 'POST',
					headers: {'Content-Type': 'text/plain;charset=utf-8'},
					body: JSON.stringify(data),
				});
				if (!response.ok) throw new Error('The order service could not accept the request.');
				const result = await response.json();
				if (!result.success || !result.orderId) throw new Error(result.message || 'The order could not be confirmed.');
				submittedIds.push(String(result.orderId));
				this.orderIds = [...submittedIds];
			}
			this.message = submittedIds.length === 1
				? 'Your order was submitted successfully and has been received.'
				: 'All ' + submittedIds.length + ' orders were submitted successfully and have been received.';
			form.reset();
			this.quantities = new Map();
			this.selectedShip = '';
			this.shipQuantity = 1;
			this.screenshotQuantity = 1;
		} catch (error) {
			this.message = this.orderIds.length
				? this.orderIds.length + ' order(s) were submitted before an error occurred. Order IDs: ' + this.orderIds.join(', ') + '. ' + (error instanceof Error ? error.message : 'The remaining submissions failed.')
				: error instanceof Error ? error.message : 'Submission failed. Please try again.';
		} finally {
			this.busy = false;
		}
	}

	private async lookup(event: SubmitEvent) {
		event.preventDefault();
		this.lookupMessage = '';
		const form = event.currentTarget as HTMLFormElement;
		if (!form.reportValidity()) return;
		this.lookupBusy = true;
		try {
			const data = {
				action: 'lookup',
				orderId: String(new FormData(form).get('lookupOrderId') ?? '').trim(),
			};
			const response = await fetch(ORDER_API_URL, {
				method: 'POST',
				headers: {'Content-Type': 'text/plain;charset=utf-8'},
				body: JSON.stringify(data),
			});
			if (!response.ok) throw new Error('The order service could not retrieve the status.');
			const result = await response.json();
			if (!result.success) throw new Error(result.message || 'Status lookup failed.');
			this.lookupMessage = 'Status: ' + String(result.status) + (result.submittedAt ? ' · Submitted: ' + new Date(result.submittedAt).toLocaleString() : '');
		} catch (error) {
			this.lookupMessage = error instanceof Error ? error.message : 'Status lookup failed. Please try again.';
		} finally {
			this.lookupBusy = false;
		}
	}

	protected render() {
		const selectedKit = [...ships, ...upgrades].find(item => item.name === this.selectedShip);
		return html`
			<section class="order-panel" id="order-panel">
				<h2>Place an Order</h2>
				<p class="intro">Choose a pre-built ship, assemble a custom component order, or upload a screenshot of your desired build. All orders are reviewed before being added to the production schedule.</p>
				<div class="order-modes" role="group" aria-label="Order type">
					<button type="button" class=${this.mode === 'ship' ? 'active' : ''} @click=${() => this.chooseMode('ship')}>Pre-built ship</button>
					<button type="button" class=${this.mode === 'parts' ? 'active' : ''} @click=${() => this.chooseMode('parts')}>Choose components</button>
					<button type="button" class=${this.mode === 'screenshot' ? 'active' : ''} @click=${() => this.chooseMode('screenshot')}>Upload build screenshot</button>
				</div>
				<form @submit=${this.submit}>
					<fieldset>
						<legend>Customer details</legend>
						<div class="form-grid">
							<label><span class="field-label">Username <span class="required">*</span></span><input name="username" required maxlength="60" autocomplete="username"></label>
							<label><span class="field-label">Company Code <span class="required">*</span></span><input name="companyCode" required minlength="1" maxlength="4" title="Company Code must be between 1 and 4 characters."></label>
							<label>Discord username (optional)<input name="discord" maxlength="80" placeholder="Optional"></label>
						</div>
					</fieldset>
					<fieldset>
						<legend>Preferred currency</legend>
						<label class="currency-field"><span class="field-label">Preferred currency <span class="required">*</span></span><select name="currency" required><option value="">Select currency</option><option>NCC</option><option>ICA</option><option>CIS</option><option>AIC</option></select></label>
					</fieldset>
					${this.mode === 'ship' ? html`
							<fieldset>
								<legend>Choose a pre-built ship</legend>
								<div class="ship-cards">
									${[...ships, ...upgrades].map(ship => html`
										<button type="button" class="ship-card ${this.selectedShip === ship.name ? 'selected' : ''}" aria-pressed=${this.selectedShip === ship.name} @click=${() => this.chooseShip(ship.name)}>
											<img src=${'imgs/' + ship.img} alt="">
											<strong>${ship.name}</strong>
										</button>
									`)}
								</div>
								<label><span class="field-label">Number of ships <span class="required">*</span></span><input type="number" min="1" max="5" step="1" .value=${String(this.shipQuantity)} @input=${(e: Event) => this.updateOrderQuantity(e, 'ship')}></label>
								${selectedKit ? html`<p class="muted">Selected: ${selectedKit.name}. Each ship will receive its own Order ID.</p>` : ''}
							</fieldset>
						` : ''}
					${this.mode === 'parts' ? html`
							<fieldset>
								<legend>Choose components and quantities</legend>
								<div class="component-list">
									${entries(prices).map(([code, price]) => html`
										<label class="component-row"><span>${code}<small>${fmt.format(price)} each</small></span><input aria-label=${'Quantity of ' + code} type="number" min="0" step="1" .value=${String(this.quantities.get(code) ?? '')} @input=${(e: Event) => this.updateQuantity(e, code)}></label>
									`)}
								</div>
							</fieldset>
						` : ''}
					${this.mode === 'screenshot' ? html`
							<fieldset>
								<legend>Desired build screenshot</legend>
								<label><span class="field-label">Number of ships <span class="required">*</span></span><input type="number" min="1" max="5" step="1" .value=${String(this.screenshotQuantity)} @input=${(e: Event) => this.updateOrderQuantity(e, 'screenshot')}></label>
								<label><span class="field-label">Upload image(s) <span class="required">*</span></span><input name="buildImages" type="file" accept="image/*" multiple required></label>
								<p class="muted">Image uploads are limited to 4 MB combined. Each ship will receive its own Order ID.</p>
							</fieldset>
						` : ''}
					<fieldset>
						<legend>Delivery and remarks</legend>
						<label>Delivery preference <select name="delivery"><option value="Moria Station (MOR)">Moria Station (MOR)</option><option value="Other location (subject to delivery charge and shipbuilder schedule)">Other location (subject to delivery charge and shipbuilder's shipping schedule)</option></select></label>
						<p class="muted">Delivery to any location other than Moria Station (MOR) is subject to an additional delivery charge and the shipbuilder's shipping schedule. Please specify your requested delivery location in the remarks.</p>
						<label>Additional instructions <textarea name="remarks" rows="3" maxlength="1500" placeholder="Optional notes or delivery details"></textarea></label>
					</fieldset>
					<div class="estimate"><span>Total costs for components (per ship)</span><strong>${fmt.format(this.total)} ${(document.querySelector('[name="currency"]') as HTMLSelectElement | null)?.value ?? ''}</strong></div>
					<div class="estimate grand-total"><span>Grand total${this.mode === 'ship' ? ' (' + this.shipQuantity + ' ships)' : this.mode === 'parts' ? '' : ' (quote required)'}</span><strong>${this.grandTotal === null ? 'To be determined' : fmt.format(this.grandTotal) + ' ' + ((document.querySelector('[name="currency"]') as HTMLSelectElement | null)?.value ?? '')}</strong></div>
					<p class="muted">This is the total based on the listed component prices at the time of your order.</p>
					<button class="submit-order" type="submit" ?disabled=${this.busy || !ORDER_API_URL}>${this.busy ? 'Submitting…' : 'Submit order'}</button>
					${!ORDER_API_URL ? html`<p class="setup-note">Order submission is not live yet. The secure order service must be connected before customers can submit orders.</p>` : ''}
					${this.message ? html`<div class="notice" role="status">${this.message}${this.orderIds.length ? html`${this.orderIds.map(id => html`<p><strong>Order ID: ${id}</strong></p>`)}<p>Status: Order Received</p><p class="muted">Save each Order ID. You will need it to check each order's status later.</p>` : ''}</div>` : ''}
				</form>
				<div class="status-lookup">
					<h3>Check an existing order</h3>
					<p class="muted">Enter your Order ID to check its current status.</p>
					<form @submit=${this.lookup}>
						<label>Order ID<input name="lookupOrderId" required maxlength="30" placeholder="GTU-YYYYMMDD-XXXXXX"></label>
						<button class="submit-order" type="submit" ?disabled=${this.lookupBusy}>${this.lookupBusy ? 'Checking…' : 'Check order status'}</button>
						${this.lookupMessage ? html`<p class="notice" role="status">${this.lookupMessage}</p>` : ''}
					</form>
				</div>
			</section>
		`;
	}

	static styles = css`
		.status-lookup { margin-top: 1.5em; padding-top: 1em; border-top: 1px solid #555; }
		.status-lookup form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1em 1.25em; align-items: end; }
		.status-lookup form label { min-width: 0; margin: 0; }
		.status-lookup form input { box-sizing: border-box; width: 100%; min-width: 0; }
		.status-lookup form button { grid-column: 1 / -1; justify-self: start; }
		.ship-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1em; margin: .75em 0 1em; }
		.ship-card { display: grid; grid-template-rows: 240px auto; gap: .75em; min-width: 0; padding: 1em; text-align: left; color: inherit; background: #181818; border: 1px solid #555; border-radius: 5px; cursor: pointer; }
		.ship-card.selected { border-color: #0af; background: #123247; }
		.ship-card img { display: block; width: 100%; height: 240px; object-fit: contain; }
		@media (max-width: 600px) { .ship-cards { grid-template-columns: minmax(0, 1fr); } .ship-card { grid-template-rows: 220px auto; } .ship-card img { height: 220px; } }
		.field-label { display: inline; }
		.order-panel { margin: 2em 0; padding: 1.25em; border: 1px solid #555; border-radius: 8px; background: #111c; }
		h2 { margin-top: 0; }
		.intro, .muted { color: #bbb; line-height: 1.5; }
		.order-modes { display: flex; flex-wrap: wrap; gap: .5em; margin: 1em 0 1.5em; }
		button, input, select, textarea { font: inherit; }
		.order-modes button, .submit-order { padding: .7em 1em; border: 1px solid #666; border-radius: 4px; background: #222; color: #eee; cursor: pointer; }
		.order-modes button.active { border-color: #0af; background: #123247; }
		fieldset { min-width: 0; margin: 1em 0; padding: 1em; border: 1px solid #444; border-radius: 5px; }
		legend { padding: 0 .4em; font-weight: bold; }
		.form-grid {
			display: grid;
			grid-template-columns: repeat(3, minmax(0, 1fr));
			column-gap: 1.25em;
			row-gap: 1em;
			align-items: start;
		}
		.form-grid > label {
			min-width: 0;
			margin: 0;
		}
		.currency-field {
			max-width: 320px;
		}
		.form-grid input,
		.form-grid select {
			width: 100%;
			min-width: 0;
			box-sizing: border-box;
		}
		@media (max-width: 760px) {
			.form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
		}
		@media (max-width: 520px) {
			.form-grid { grid-template-columns: minmax(0, 1fr); }
		}
		form label { display: grid; min-width: 0; gap: .4em; margin: .5em 0; }
		form input:not([type=file]), form select, form textarea { box-sizing: border-box; width: 100%; max-width: 100%; min-width: 0; padding: .6em; color: #eee; background: #151515; border: 1px solid #666; border-radius: 3px; }
		.required { color: #ff9a75; }
		.component-list { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: .3em 1em; max-height: 360px; overflow: auto; }
		.component-row { display: flex !important; align-items: center; justify-content: space-between; gap: .5em; padding: .25em 0; }
		.component-row small { display: block; color: #aaa; font-size: .8em; }
		.component-row input { width: 5em !important; }
		.estimate { display: flex; justify-content: space-between; gap: 1em; padding: 1em 0; border-top: 1px solid #555; font-size: 1.1em; }
		.submit-order { background: #07527a; border-color: #0af; }
		.submit-order:disabled { opacity: .5; cursor: not-allowed; }
		.setup-note, .notice { padding: .8em; border-radius: 4px; background: #332b16; color: #ffe0a0; }
		@media (max-width: 600px) { .order-panel { padding: .8em; } .order-modes { display: grid; } .estimate { flex-direction: column; } .status-lookup form { grid-template-columns: minmax(0, 1fr); } .status-lookup form button { grid-column: auto; } }
	`;
}
