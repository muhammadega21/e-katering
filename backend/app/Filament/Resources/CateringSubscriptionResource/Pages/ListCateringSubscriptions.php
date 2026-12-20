<?php

namespace App\Filament\Resources\CateringSubscriptionResource\Pages;

use App\Filament\Resources\CateringSubscriptionResource;
use App\Filament\Resources\CateringSubscriptionResource\Widgets\CateringSubcriptionStats;
use Filament\Actions;
use Filament\Resources\Pages\ListRecords;
use Override;

class ListCateringSubscriptions extends ListRecords
{
    protected static string $resource = CateringSubscriptionResource::class;

    #[Override]
    protected function getHeaderWidgets(): array
    {
        return [
            CateringSubcriptionStats::class
        ];
    }

    protected function getHeaderActions(): array
    {
        return [
            Actions\CreateAction::make(),
        ];
    }
}
