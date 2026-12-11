import { Heading } from "../management/ui/Heading.jsx";
import { Panel as SharedPanel } from "../management/ManagementUI.jsx";
import { DataState } from "../management/ui/DataState.jsx";
import { ConfirmAction as SharedConfirm } from "../management/ui/ConfirmAction.jsx";
export { Button } from "../management/ui/Button.jsx";
export { Status } from "../management/ui/Status.jsx";
export { Icon } from "../management/ManagementUI.jsx";
export { ClientList as DataTable } from "../management/ui/ClientList.jsx";
export { FormDialog as ModalForm } from "../management/ui/FormDialog.jsx";
export { Field, TextField, SelectField } from "../management/ui/FormFields.jsx";
export function PageTitle({ title, subtitle, actions }) {
  return (
    <div className="mb-5">
      <Heading title={title} description={subtitle}>
        <div className="flex flex-wrap gap-2">{actions}</div>
      </Heading>
    </div>
  );
}
export function Panel({ children, title }) {
  return (
    <SharedPanel>
      {title && <h2 className="mb-4 font-semibold">{title}</h2>}
      {children}
    </SharedPanel>
  );
}
export function Resource({ resource, children }) {
  return (
    <DataState resource={resource}>
      {!resource.loading && !resource.error && resource.data != null
        ? children(resource.data)
        : null}
    </DataState>
  );
}
export function ConfirmAction({ reason = false, onSave, ...props }) {
  return <SharedConfirm {...props} needsReason={reason} onSubmit={onSave} />;
}
