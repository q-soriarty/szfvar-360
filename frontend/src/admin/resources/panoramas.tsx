import {
  List,
  Datagrid,
  TextField,
  NumberField,
  BooleanField,
  ReferenceField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  BooleanInput,
  ReferenceInput,
  Create,
} from 'react-admin';

export function PanoramaList() {
  return (
    <List>
      <Datagrid rowClick="edit">
        <TextField source="id" />
        <ReferenceField source="checkpoint_id" reference="checkpoints">
          <TextField source="name" />
        </ReferenceField>
        <TextField source="name" />
        <TextField source="image_path" />
        <BooleanField source="is_entry_point" />
        <NumberField source="sort_order" />
      </Datagrid>
    </List>
  );
}

export function PanoramaEdit() {
  return (
    <Edit>
      <SimpleForm>
        <ReferenceInput source="checkpoint_id" reference="checkpoints" />
        <TextInput source="name" />
        <TextInput source="image_path" />
        <TextInput source="thumbnail_path" />
        <NumberInput source="default_yaw" />
        <NumberInput source="default_pitch" />
        <NumberInput source="default_fov" />
        <BooleanInput source="is_entry_point" />
        <NumberInput source="sort_order" />
      </SimpleForm>
    </Edit>
  );
}

export function PanoramaCreate() {
  return (
    <Create>
      <SimpleForm>
        <ReferenceInput source="checkpoint_id" reference="checkpoints" />
        <TextInput source="name" />
        <TextInput source="image_path" />
        <NumberInput source="default_yaw" defaultValue={0} />
        <NumberInput source="default_pitch" defaultValue={0} />
        <NumberInput source="default_fov" defaultValue={90} />
        <BooleanInput source="is_entry_point" defaultValue={false} />
        <NumberInput source="sort_order" defaultValue={0} />
      </SimpleForm>
    </Create>
  );
}
