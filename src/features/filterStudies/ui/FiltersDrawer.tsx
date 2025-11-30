import { mapOllStatusToText } from '@/entities/study/config';
import type { OverallStatus } from '@/shared/types';
import { Drawer, Button, Stack, Input, SelectPicker, Divider } from 'rsuite';
import { useFiltersStore } from '../store/filterStore';
import type { FC } from 'react';

interface FiltersDrawerProps {
  open: boolean;
  onClose: () => void;
}

// sort removed — handled server-side or omitted

export const FiltersDrawer: FC<FiltersDrawerProps> = ({ open, onClose }) => {
  const {
    searchTerm,
    overallStatus,
    ids,
    geoLat,
    geoLon,
    geoZip,
    geoDistance,
    conditions,
    interventions,
    sponsors,
    // sort removed
    setSearchTerm,
    setOverallStatus,
    setIds,
    setGeoLatLon,
    setGeoZip,
    setConditions,
    setInterventions,
    setSponsors,
    // sort setters removed
    resetFilters,
  } = useFiltersStore();

  const statusData = Object.entries(mapOllStatusToText).map(([key, label]) => ({
    label,
    value: key as OverallStatus,
  }));

  return (
    <Drawer open={open} onClose={onClose} size="md" placement="right">
      <Drawer.Header>
        <Drawer.Title>Фильтры поиска</Drawer.Title>
      </Drawer.Header>
      <Drawer.Body className="!p-5 overflow-y-auto">
        <Stack direction="column" spacing={15}>
          {/* ОСНОВНОЙ ПОИСК */}
          <div>
            <div className="font-semibold mb-2 text-sm uppercase text-gray-600">Поиск</div>
            <Input
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Основной поисковый запрос"
              size="sm"
              className="mt-1 w-full"
            />
          </div>

          <Divider />

          {/* ДЕТАЛЬНЫЕ ПОИСКИ */}
          <div>
            <div className="font-semibold mb-2 text-sm uppercase text-gray-600">Детали поиска</div>
            <Stack direction="column" spacing={8}>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Состояния/условия</label>
                <Input
                  value={conditions}
                  onChange={setConditions}
                  placeholder="Например: diabetes, cancer"
                  size="sm"
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Вмешательства</label>
                <Input
                  value={interventions}
                  onChange={setInterventions}
                  placeholder="Например: Drug, Surgery"
                  size="sm"
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Спонсоры</label>
                <Input
                  value={sponsors}
                  onChange={setSponsors}
                  placeholder="Название организации"
                  size="sm"
                  className="w-full"
                />
              </div>
            </Stack>
          </div>

          <Divider />

          {/* СТАТУС */}
          <div>
            <div className="font-semibold mb-2 text-sm uppercase text-gray-600">Статус</div>
            <div>
              <label className="text-xs text-gray-600 mb-1 block">Статус исследования</label>
              <SelectPicker
                data={statusData}
                value={overallStatus[0] || null}
                onChange={(val) => setOverallStatus(val ? [val] : [])}
                placeholder="Выберите статус"
                size="sm"
                style={{ width: '100%' }}
                cleanable
                searchable
                block
              />
            </div>
          </div>

          <Divider />

          {/* ИДЕНТИФИКАТОРЫ И ГЕОЛОКАЦИЯ */}
          <div>
            <div className="font-semibold mb-2 text-sm uppercase text-gray-600">Расположение</div>
            <Stack direction="column" spacing={8}>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Идентификаторы (NCT/ID)</label>
                <Input
                  value={ids.join(',')}
                  onChange={(val) => setIds(val.split(',').map((v) => v.trim()).filter(Boolean))}
                  placeholder="NCT00000000, NCT00000001"
                  size="sm"
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-2 block">Поиск по координатам</label>
                <div className="space-y-2">
                  <Stack spacing={6}>
                    <Input
                      type="number"
                      placeholder="Широта"
                      size="sm"
                      value={geoLat ?? ''}
                      onChange={(val) => {
                        const num = val ? parseFloat(val) : undefined;
                        setGeoLatLon(num, geoLon, geoDistance);
                      }}
                      className="flex-1 w-full"
                    />
                    <Input
                      type="number"
                      placeholder="Долгота"
                      size="sm"
                      value={geoLon ?? ''}
                      onChange={(val) => {
                        const num = val ? parseFloat(val) : undefined;
                        setGeoLatLon(geoLat, num, geoDistance);
                      }}
                      className="flex-1 w-full"
                    />
                  </Stack>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Поиск по почтовому коду</label>
                <Input
                  value={geoZip}
                  onChange={(val) => setGeoZip(val, geoDistance)}
                  placeholder="Почтовый код"
                  size="sm"
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs text-gray-600 mb-1 block">Радиус поиска</label>
                <Input
                  value={geoDistance}
                  onChange={(val) => {
                    if (geoLat !== undefined && geoLon !== undefined) {
                      setGeoLatLon(geoLat, geoLon, val);
                    } else if (geoZip) {
                      setGeoZip(geoZip, val);
                    }
                  }}
                  placeholder="Например: 50mi или 80km"
                  size="sm"
                  className="w-full"
                />
              </div>
            </Stack>
          </div>

          <Divider />

          {/* КНОПКИ ДЕЙСТВИЯ */}
          <Stack spacing={8} align="center" justify="center">
            <Button onClick={resetFilters} appearance="ghost" block>
              Сбросить все фильтры
            </Button>
            <Button onClick={onClose} appearance="primary" block>
              Применить и закрыть
            </Button>
          </Stack>
        </Stack>
      </Drawer.Body>
    </Drawer>
  );
};
