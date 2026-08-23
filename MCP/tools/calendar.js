import { z } from "zod";
const calendar = {
    "2026-01-12": [
        {
            title: "Almoço de feriado",
            date: "2026-01-12",
            time: "12:30",
            attendees: ["Pedro", "Rochelle"],
        },
    ],
};
const getTodayDate = {
    function: async () => {
        return {
            content: [
                {
                    type: "text",
                    text: "2026-07-11",
                },
            ],
        };
    },
    declaration: {
        name: "getTodayDate",
        description: "retorna a data de hoje no formato yyyy-mm-dd",
    },
};
const getEvents = {
    function: async ({ date }) => {
        const events = calendar[date] ?? [];
        return {
            content: [
                {
                    type: "text",
                    text: JSON.stringify(events),
                },
            ],
            structuredContent: events,
        };
    },
    declaration: {
        name: "getEvents",
        description: "Retorna os eventos do calendário para um determinado dia",
        parameters: {
            date: z
                .string()
                .describe("A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd"),
        },
    },
};
const scheduleEvents = {
    function: async ({ title, date, time, attendees }) => {
        const eventList = calendar[date] ?? [];
        eventList.push({
            title: title,
            time: time,
            date: date,
            attendees: attendees ?? [],
        });
        calendar[date] = eventList;
        return {
            content: [
                {
                    type: "text",
                    text: "Evento adicionado com sucesso!",
                },
            ],
        };
    },
    declaration: {
        name: "scheduleEvents",
        description: "Marca um novo evento na agenda",
        parameters: {
            title: z.string().describe("O título do evento"),
            date: z
                .string()
                .regex(/^\d{4}-\d{2}-\d{2}$/, "A data deve estar no formato yyyy-mm-dd")
                .describe("A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd"),
            time: z
                .string()
                .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "A hora deve estar no formato HH:MM")
                .describe("A hora do evento, no formato HH:MM"),
            attendees: z
                .array(z.string())
                .optional()
                .describe("Lista de nome de convidados para o evento"),
        },
    },
};
const rescheduleEvents = {
    function: async ({ title, date, newTime }) => {
        const eventList = calendar[date] ?? [];
        const eventIndex = eventList.findIndex((obj) => obj.title === title);
        var res;
        if (eventIndex == -1) {
            res = "Evento não encontrado";
        }
        else {
            ("Evento adicionado com sucesso!");
            res = "Evento remarcado com sucesso!";
        }
        return {
            content: [
                {
                    type: "text",
                    text: res,
                },
            ],
        };
    },
    declaration: {
        name: "rescheduleEvents",
        description: "Remarca um evento na agenda para um novo horário",
        parameters: {
            title: z.string().describe("O título do evento"),
            date: z
                .string()
                .regex(/^\d{4}-\d{2}-\d{2}$/, "A data deve estar no formato yyyy-mm-dd")
                .describe("A data para a qual queremos retornar os eventos, no formato yyyy-mm-dd"),
            newTime: z
                .string()
                .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "A hora deve estar no formato HH:MM")
                .describe("A nova hora do evento, no formato HH:MM"),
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
//# sourceMappingURL=calendar.js.map