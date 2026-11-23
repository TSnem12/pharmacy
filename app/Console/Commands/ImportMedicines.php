<?php

namespace App\Console\Commands;

use App\Models\Manufacturer;
use App\Models\Medicine;
use Illuminate\Console\Command;

class ImportMedicines extends Command
{
    protected $signature = 'import:medicines';

    protected $description = 'Import medicines from the CSV file';

    public function handle()
    {
        $path = database_path('data/egyptian-drugs.csv');

        if (! file_exists($path)) {
            $this->error("File not found: $path");
            return self::FAILURE;
        }

        Medicine::truncate();

        $file = fopen($path, 'r');
        fgetcsv($file); // skip the header row

        $manufacturers = [];
        $batch = [];
        $count = 0;
        $now = now();

        while (($row = fgetcsv($file)) !== false) {
            if (count($row) < 7 || trim($row[0]) === '') {
                continue;
            }

            $manufacturerName = trim($row[3]);
            $manufacturerId = null;

            if ($manufacturerName !== '') {
                $manufacturerId = $manufacturers[$manufacturerName]
                    ??= Manufacturer::firstOrCreate(['name' => $manufacturerName])->id;
            }

            $batch[] = [
                'manufacturer_id'    => $manufacturerId,
                'commercial_name_en' => trim($row[0]),
                'commercial_name_ar' => trim($row[1]) ?: null,
                'scientific_name'    => trim($row[2]) ?: null,
                'drug_class'         => trim($row[4]) ?: null,
                'route'              => trim($row[5]) ?: null,
                'price_egp'          => is_numeric($row[6]) ? $row[6] : null,
                'created_at'         => $now,
                'updated_at'         => $now,
            ];

            if (count($batch) === 500) {
                Medicine::insert($batch);
                $count += count($batch);
                $batch = [];
                $this->info("Imported $count...");
            }
        }

        if ($batch) {
            Medicine::insert($batch);
            $count += count($batch);
        }

        fclose($file);

        $this->info("Done. Total medicines imported: $count");

        return self::SUCCESS;
    }
}
