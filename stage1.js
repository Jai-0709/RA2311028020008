const fetch = require('node-fetch');

const URL = 'http://20.207.122.201/evaluation-service/notifications';
const TOKEN = process.env.AUTH_TOKEN || 'YOUR_TOKEN_HERE';

const priorityRank = {
	Placement: 1,
	Result: 2,
	Event: 3,
};

function sortNotifications(items) {
	return items.slice().sort((a, b) => {
		const typeA = priorityRank[a.type] ?? Number.MAX_SAFE_INTEGER;
		const typeB = priorityRank[b.type] ?? Number.MAX_SAFE_INTEGER;

		if (typeA !== typeB) {
			return typeA - typeB;
		}

		const timeA = new Date(a.timestamp).getTime();
		const timeB = new Date(b.timestamp).getTime();
		return timeB - timeA;
	});
}

async function main() {
	if (TOKEN === 'YOUR_TOKEN_HERE') {
		console.error('Set AUTH_TOKEN or replace YOUR_TOKEN_HERE with a valid token.');
		process.exit(1);
	}

	const response = await fetch(URL, {
		headers: {
			Authorization: `Bearer ${TOKEN}`,
		},
	});

	if (!response.ok) {
		throw new Error(`Request failed: ${response.status} ${response.statusText}`);
	}

	const data = await response.json();
	const sorted = sortNotifications(data);
	const top10 = sorted.slice(0, 10);

	console.log(JSON.stringify(top10, null, 2));
}

main().catch((error) => {
	console.error('Error:', error.message);
	process.exit(1);
});
