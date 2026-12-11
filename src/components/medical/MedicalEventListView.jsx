import { Link } from "react-router";
import {
  array,
  label,
  dateTime,
  number,
} from "../../utils/medical/medicalView.js";
import {
  PageTitle,
  Button,
  Icon,
  Resource,
  DataTable,
  Status,
} from "./MedicalUI.jsx";
import { EventForm } from "./EventForms.jsx";
export default function MedicalEventListView({
  resource,
  creating,
  setCreating,
  navigate,
}) {
  return (
    <div>
      <PageTitle
        title="Sự kiện hiến máu"
        subtitle="Tổ chức sự kiện và theo dõi kết quả phê duyệt."
        actions={
          <>
            <Button onClick={resource.retry}>
              <Icon name="refresh" /> Làm mới
            </Button>
            <Button primary onClick={() => setCreating(true)}>
              <Icon name="add" /> Tạo sự kiện
            </Button>
          </>
        }
      />
      <Resource resource={resource}>
        {(rows) => (
          <DataTable
            rows={array(rows)}
            rowKey="eventId"
            searchFields={["eventName", "description"]}
            filterKey="approvalStatus"
            filters={["PENDING", "APPROVED", "REJECTED"]}
            columns={[
              {
                key: "eventName",
                title: "Tên sự kiện",
                render: (r) => (
                  <Link
                    className="font-semibold text-[#B4232D] hover:underline"
                    to={`/medical/events/${r.eventId}`}
                  >
                    {r.eventName}
                  </Link>
                ),
              },
              {
                key: "donationType",
                title: "Loại hiến",
                render: (r) => label(r.donationType),
              },
              {
                key: "startDateTime",
                title: "Bắt đầu",
                render: (r) => dateTime(r.startDateTime),
              },
              {
                key: "totalCapacity",
                title: "Sức chứa",
                render: (r) => number(r.totalCapacity),
              },
              {
                key: "approvalStatus",
                title: "Phê duyệt",
                render: (r) => <Status value={r.approvalStatus} />,
              },
              {
                key: "eventStatus",
                title: "Hoạt động",
                render: (r) => <Status value={r.eventStatus} />,
              },
            ]}
          />
        )}
      </Resource>
      {creating && (
        <EventForm
          onClose={() => setCreating(false)}
          onSaved={(result) => {
            resource.retry();
            if (result?.eventId) navigate(`/medical/events/${result.eventId}`);
          }}
        />
      )}
    </div>
  );
}
