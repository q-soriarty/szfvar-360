import {
  List,
  Datagrid,
  TextField,
  NumberField,
  BooleanField,
  Edit,
  SimpleForm,
  TextInput,
  NumberInput,
  BooleanInput,
  SelectInput,
  Create,
} from 'react-admin';

const ICON_CHOICES = [
  { id: 'map-pin', name: 'Map Pin (altalanos)' },
  { id: 'landmark', name: 'Landmark (nevezetesseg)' },
  { id: 'church', name: 'Church (templom)' },
  { id: 'castle', name: 'Castle (var/palota)' },
  { id: 'trees', name: 'Trees (park/termeszet)' },
  { id: 'building', name: 'Building (epulet)' },
  { id: 'train-front', name: 'Train (vasutallomas)' },
  { id: 'waves', name: 'Waves (viz/strand)' },
  { id: 'clock', name: 'Clock (ora/toronyora)' },
  { id: 'trophy', name: 'Trophy (sport)' },
];

export function CheckpointList() {
  return (
    <List>
      <Datagrid rowClick="edit">
        <TextField source="id" />
        <TextField source="name" />
        <TextField source="icon" />
        <NumberField source="map_x" />
        <NumberField source="map_y" />
        <BooleanField source="is_active" />
        <NumberField source="sort_order" />
      </Datagrid>
    </List>
  );
}

export function CheckpointEdit() {
  return (
    <Edit>
      <SimpleForm>
        <TextInput source="name" />
        <TextInput source="description" multiline />
        <SelectInput source="icon" choices={ICON_CHOICES} />
        <NumberInput source="map_x" />
        <NumberInput source="map_y" />
        <NumberInput source="latitude" />
        <NumberInput source="longitude" />
        <TextInput source="address" />
        <TextInput source="website_url" />
        <BooleanInput source="is_active" />
        <NumberInput source="sort_order" />
      </SimpleForm>
    </Edit>
  );
}

export function CheckpointCreate() {
  return (
    <Create>
      <SimpleForm>
        <TextInput source="name" />
        <TextInput source="description" multiline />
        <SelectInput source="icon" choices={ICON_CHOICES} defaultValue="map-pin" />
        <NumberInput source="map_x" />
        <NumberInput source="map_y" />
        <NumberInput source="latitude" />
        <NumberInput source="longitude" />
        <TextInput source="address" />
        <TextInput source="website_url" />
        <BooleanInput source="is_active" defaultValue={true} />
        <NumberInput source="sort_order" defaultValue={0} />
      </SimpleForm>
    </Create>
  );
}
