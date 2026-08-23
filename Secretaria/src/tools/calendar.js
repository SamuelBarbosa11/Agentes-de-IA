var calendar = {
	"2026-01-12": [
		{
			title: "Almoço de feriado",
			time: "12:30",
			attendees: ["Pedro", "Rochelle"],
		},
	],
};

const getTodayDate = {
	function: () => {
		return "2026-07-11";
	},
	declaration: {
		name: "getTodayDate",
		description: "retorna a data de hoje no formato yyyy-mm-dd",
	},
};

const getEvents = {
	function: ({ date }) => {
		return calendar[date] ?? [];
	},
	declaration: {
		name: "getEvents",
		description: "Retorna os eventos do calendário para um determinado dia",
		parameters: {
			type: "OBJECT",
			properties: {
				date: {
					type: "STRING",
					description:
						"A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd",
				},
			},
			required: ["date"],
		},
	},
};

const scheduleEvents = {
	function: ({ title, date, time, attendees }) => {
		const eventList = calendar[date] ?? [];
		eventList.push({
			title: title,
			time: time,
			date: date,
			attendees: attendees ?? [],
		});

		calendar[date] = eventList;

		return "Evento adicionado com sucesso!";
	},
	declaration: {
		name: "scheduleEvents",
		description: "Marca um novo evento na agenda",
		parameters: {
			type: "OBJECT",
			properties: {
				title: {
					type: "STRING",
					description: "O título do evento",
				},
				date: {
					type: "STRING",
					description:
						"A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd",
				},
				time: {
					type: "STRING",
					description: "A hora do evento, no formato HH:MM",
				},
				attendees: {
					type: "ARRAY",
					items: { type: "STRING" },
					description: "Lista de nome de convidados para o evento",
				},
			},
			required: ["title", "date", "time"],
		},
	},
};

const rescheduleEvents = {
	function: ({ title, date, newTime, attendees }) => {
		const eventList = calendar[date] ?? [];
    const eventIndex = eventList.findIndex((obj) => obj.title === title);
		
    if (eventList == -1) {
      return "Evento não encontrado"
    }

    calendar[date][eventIndex].time = newTime;
		return "Evento remarcado com sucesso!";
	},

	declaration: {
		name: "rescheduleEvents",
		description: "Remarca um evento na agenda para um novo horário",
		parameters: {
			type: "OBJECT",
			properties: {
				title: {
					type: "STRING",
					description: "O título do evento",
				},
				date: {
					type: "STRING",
					description:
						"A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd",
				},
				newTime: {
					type: "STRING",
					description: "A nova hora do evento, no formato HH:MM",
				},
			},
			required: ["title", "date", "newTime"],
		},
	},
};

const allDefinitions = [
	getTodayDate,
	getEvents,
	scheduleEvents,
	rescheduleEvents,
];

export { allDefinitions };
