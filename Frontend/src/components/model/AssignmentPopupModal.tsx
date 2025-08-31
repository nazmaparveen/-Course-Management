import React, { ChangeEvent } from "react";
// import AssignmentPopupModal from "../components/model/AssignmentPopupModal";


interface Patient {
  id: number;
  name: string;
}

interface Medication {
  id: number;
  name: string;
}

interface MedicationAssignment {
  medicationId: number | "";
  startDate: string;
  endDate: string;
}

interface AssignmentFormData {
  patientId: number | "";
  medications: MedicationAssignment[];
}

interface Props {
  show: boolean;
  handleClose: () => void;
  assignment: any;
  formData: AssignmentFormData;
  handleChange: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement> | { target: { name: string; value: any } }) => void;
  handleSubmit: (e: React.FormEvent) => void;
  patients: Patient[];
  medications: Medication[];
}

const AssignmentPopupModal: React.FC<Props> = ({
  show,
  handleClose,
  assignment,
  formData,
  handleChange,
  handleSubmit,
  patients,
  medications,
}) => {
  if (!show) return null;

  const handleMedicationChange = (index: number, field: string, value: string) => {
    const updatedMedications = [...formData.medications];
    updatedMedications[index] = {
      ...updatedMedications[index],
      [field]: value
    };
    handleChange({
      target: {
        name: 'medications',
        value: updatedMedications
      }
    } as any);
  };

  const handleAddMedication = () => {
    const updatedMedications = [...formData.medications, {
      medicationId: "",
      startDate: "",
      endDate: ""
    }];
    handleChange({
      target: {
        name: 'medications',
        value: updatedMedications
      }
    } as any);
  };

  const handleRemoveMedication = (index: number) => {
    const updatedMedications = formData.medications.filter((_, i) => i !== index);
    handleChange({
      target: {
        name: 'medications',
        value: updatedMedications
      }
    } as any);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">
          {assignment ? "Edit Assignment" : "Add Assignment"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Patient Selector */}
          <div>
            <label className="block mb-1 font-medium" htmlFor="patientId">
              Patient
            </label>
            <select
              id="patientId"
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              required
              className="w-full border px-3 py-2 rounded"
            >
              <option value="">Select patient</option>
              {patients.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Medications List */}
          {formData.medications.map((medication, index) => (
            <div key={index} className="p-4 border rounded mb-4">
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-medium">Medication {index + 1}</h3>
                {index > 0 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveMedication(index)}
                    className="text-red-600 hover:text-red-800"
                  >
                    Remove
                  </button>
                )}
              </div>
              
              {/* Medication Selector */}
              <div className="mb-4">
                <label className="block mb-1 font-medium" htmlFor={`medications.${index}.medicationId`}>
                  Medication
                </label>
                <select
                  id={`medications.${index}.medicationId`}
                  name={`medications.${index}.medicationId`}
                  value={medication.medicationId}
                  onChange={(e) => handleMedicationChange(index, 'medicationId', e.target.value)}
                  required
                  className="w-full border px-3 py-2 rounded"
                >
                  <option value="">Select medication</option>
                  {medications.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Start Date */}
              <div className="mb-4">
                <label className="block mb-1 font-medium" htmlFor={`medications.${index}.startDate`}>
                  Start Date
                </label>
                <input
                  type="date"
                  id={`medications.${index}.startDate`}
                  name={`medications.${index}.startDate`}
                  value={medication.startDate}
                  onChange={(e) => handleMedicationChange(index, 'startDate', e.target.value)}
                  required
                  className="w-full border px-3 py-2 rounded"
                />
              </div>

              {/* End Date */}
              <div>
                <label className="block mb-1 font-medium" htmlFor={`medications.${index}.endDate`}>
                  End Date
                </label>
                <input
                  type="date"
                  id={`medications.${index}.endDate`}
                  name={`medications.${index}.endDate`}
                  value={medication.endDate}
                  onChange={(e) => handleMedicationChange(index, 'endDate', e.target.value)}
                  required
                  className="w-full border px-3 py-2 rounded"
                />
              </div>
            </div>
          ))}

          {/* Add Medication Button */}
          <button
            type="button"
            onClick={handleAddMedication}
            className="w-full py-2 mb-4 text-blue-600 border border-blue-600 rounded hover:bg-blue-50"
          >
            Add Another Medication
          </button>

          {/* Submit Button */}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 rounded border border-gray-300"
            >
              Cancel
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
              Save Assignment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignmentPopupModal;
