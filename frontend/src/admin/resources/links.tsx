import {
  List,
  Datagrid,
  TextField,
  NumberField,
  ReferenceField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  ReferenceInput,
  Create,
} from 'react-admin';

export function LinkList() {
  return (
    <List>
      <Datagrid rowClick="edit">
        <TextField source="id" />
        <ReferenceField source="from_node_id" reference="panoramas">
          <TextField source="name" />
        </ReferenceField>
        <ReferenceField source="to_node_id" reference="panoramas">
          <TextField source="name" />
        </ReferenceField>
        <NumberField source="yaw" />
        <NumberField source="pitch" />
        <TextField source="label" />
      </Datagrid>
    </List>
  );
}

export function LinkEdit() {
  return (
    <Edit>
      <SimpleForm>
        <ReferenceInput source="from_node_id" reference="panoramas" />
        <ReferenceInput source="to_node_id" reference="panoramas" />
        <NumberInput source="yaw" />
        <NumberInput source="pitch" />
        <TextInput source="label" />
      </SimpleForm>
    </Edit>
  );
}

export function LinkCreate() {
  return (
    <Create>
      <SimpleForm>
        <ReferenceInput source="from_node_id" reference="panoramas" />
        <ReferenceInput source="to_node_id" reference="panoramas" />
        <NumberInput source="yaw" defaultValue={0} />
        <NumberInput source="pitch" defaultValue={0} />
        <TextInput source="label" />
      </SimpleForm>
    </Create>
  );
}
