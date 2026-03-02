import { Admin, Resource } from 'react-admin';
import { dataProvider } from './dataProvider';
import { authProvider } from './authProvider';
import { CheckpointList, CheckpointEdit, CheckpointCreate } from './resources/checkpoints';
import { PanoramaList, PanoramaEdit, PanoramaCreate } from './resources/panoramas';
import { LinkList, LinkEdit, LinkCreate } from './resources/links';

/** React Admin alkalmazas - admin felulet belepteto pontja */
export function AdminApp() {
  return (
    <Admin dataProvider={dataProvider} authProvider={authProvider}>
      <Resource
        name="checkpoints"
        list={CheckpointList}
        edit={CheckpointEdit}
        create={CheckpointCreate}
      />
      <Resource
        name="panoramas"
        list={PanoramaList}
        edit={PanoramaEdit}
        create={PanoramaCreate}
      />
      <Resource
        name="links"
        list={LinkList}
        edit={LinkEdit}
        create={LinkCreate}
      />
    </Admin>
  );
}
