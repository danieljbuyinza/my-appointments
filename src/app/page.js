"use client";

import { useState, useEffect, useCallback } from "react";
import AddAppointment from "@/components/AddAppointment";
import Search from "@/components/Search";
import { BiUser } from "react-icons/bi";
import AppointmentInfo from "@/components/AppointmentInfo";

export default function Home() {
	const [appointments, setAppointments] = useState([]);
	const [query, setQuery] = useState("");
	const [sortBy, setSortBy] = useState("petName");
	const [orderBy, setOrderBy] = useState("asc");

	const filteredAppointments = appointments
		.filter((filteredAppointment) => {
			return (
				filteredAppointment.petName
					.toLowerCase()
					.includes(query.toLowerCase()) ||
				filteredAppointment.ownerName
					.toLowerCase()
					.includes(query.toLowerCase()) ||
				filteredAppointment.aptNotes.toLowerCase().includes(query.toLowerCase())
			);
		})
		.sort((a, b) => {
			let order = orderBy === "asc" ? 1 : -1;
			return a[sortBy].toLowerCase() < b[sortBy].toLowerCase()
				? -1 * order
				: 1 * order;
		});

	const fetchAppointments = useCallback(() => {
		fetch("./data.json")
			.then((response) => response.json())
			.then((data) => {
				setAppointments(data);
			});
	}, []);

	useEffect(() => {
		fetchAppointments();
	}, [fetchAppointments]);

	return (
		<div className="container font-thin mx-auto my-3">
			<BiUser className="text-5xl text-blue-400" />
			<h1 className="mb-5 text-5xl">My Appointments</h1>
			<AddAppointment
				onSendAppointment={(myAppointment) =>
					setAppointments([...appointments, myAppointment])
				}
				lastId={appointments.reduce(
					(max, item) => (Number(item.id) > max ? Number(item.id) : max),
					0
				)}
			/>

			<Search
				query={query}
				onQueryChange={(myQuery) => setQuery(myQuery)}
				orderBy={orderBy}
				onOrderByChange={(mySort) => setOrderBy(mySort)}
				sortBy={sortBy}
				onSortByChange={(mySort) => setSortBy(mySort)}
			/>

			<ul className="divide-y divide-gray-200">
				{filteredAppointments.map((appointment) => (
					<AppointmentInfo
						key={appointment.id}
						appointment={appointment}
						onDeleteAppointment={(appointmentId) =>
							setAppointments(
								appointments.filter(
									(appointment) => appointment.id !== appointmentId
								)
							)
						}
					/>
				))}
			</ul>
		</div>
	);
}
