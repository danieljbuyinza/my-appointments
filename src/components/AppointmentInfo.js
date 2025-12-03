import { BiTrash } from "react-icons/bi";

export default function AppointmentInfo({ appointment, onDeleteAppointment }) {
	return (
		<li className="px-3 py-3 flex items-start">
			<button
				type="button"
				onClick={() => onDeleteAppointment(appointment.id)}
				className="p-1.5 mr-1.5 mt-1 rounded text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
			>
				<BiTrash className="text-sm" />
			</button>
			<div className="grow">
				<div className="flex items-center">
					<span className="flex-none font-medium text-xl text-blue-500">
						{appointment.petName}
					</span>
					<span className="grow text-right">{appointment.aptDate}</span>
				</div>
				<div>
					<span className="text-blue-500">Owner:</span> {appointment.ownerName}
				</div>
				<div className="leading-tight">{appointment.aptNotes}</div>
			</div>
		</li>
	);
}
