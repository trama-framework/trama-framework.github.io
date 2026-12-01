// The code of the comparison on the "Why Trama" page. Code is the same in every language.
//
// Filament side: copied from Filament v5.12.0.
// Every example names the file it was copied from, in the Filament repository at that tag,
// and the page links to it. Nothing on that side is written from memory. An excerpt is a
// contiguous part of the file; where lines were left out, the caption says "excerpt".
//
// Trama side: the design of Trama, not running code.

export const FILAMENT_TAG = 'v5.12.0';
const FILAMENT = `https://github.com/filamentphp/filament/blob/${FILAMENT_TAG}/`;

export interface Example {
  /** What the bar of the code block says. */
  file: string;
  lang: 'php' | 'blade' | 'json' | 'text';
  code: string;
  /** True when lines of the original were left out. */
  excerpt?: boolean;
}

export interface Reference {
  /** Path in the Filament repository at the tag. */
  path: string;
  /** Section of a documentation page, or line of a source file. */
  where: string;
  url: string;
}

export interface Row {
  id: string;
  filament: { examples: Example[]; references: Reference[] };
  trama: { examples: Example[] };
}

const ref = (path: string, where: string, anchor = ''): Reference => ({ path, where, url: FILAMENT + path + anchor });

export const rows: Row[] = [
  {
    id: 'data',
    filament: {
      examples: [
        {
          file: 'packages/panels/src/Resources/Pages/EditRecord.php',
          lang: 'php',
          code: String.raw`protected function handleRecordUpdate(Model $record, array $data): Model
{
    $record->update($data);

    return $record;
}`,
        },
      ],
      references: [
        ref('packages/panels/src/Resources/Pages/EditRecord.php', 'L294', '#L294'),
        ref('docs/03-resources/01-overview.md', 'Introduction'),
        ref('docs/03-resources/04-editing-records.md', 'Customizing the saving process'),
        ref('packages/tables/docs/09-custom-data.md', 'Introduction'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'CustomerSource.php',
          lang: 'php',
          code: String.raw`/** @extends Source<Customer> */
final class CustomerSource extends Source
{
    protected function path(DataContext $context): ?string
    {
        return '/customers';
    }
}`,
        },
        {
          file: 'CustomerEditPage.php',
          lang: 'php',
          excerpt: true,
          code: String.raw`private function save(DataContext $context, NextStepFactory $nextStep): DoNothing
{
    $this->customers->update($context);

    return $nextStep->doNothing()->notify('Customer saved.');
}`,
        },
      ],
    },
  },
  {
    id: 'permissions',
    filament: {
      examples: [
        {
          file: 'packages/actions/docs/01-overview.md',
          lang: 'php',
          code: String.raw`use Filament\Actions\Action;

Action::make('edit')
    ->url(fn (): string => route('posts.edit', ['post' => $this->post]))
    ->authorize('update')`,
        },
      ],
      references: [
        ref('docs/03-resources/01-overview.md', 'Security, Authorization'),
        ref('packages/actions/docs/01-overview.md', 'Authorization using a policy'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'DeleteCustomerAction.php',
          lang: 'php',
          code: String.raw`final class DeleteCustomerAction extends ModelAction
{
    public function visible(DataContext $context): bool
    {
        return $context->session->hasScope('customers.delete');
    }
}`,
        },
        {
          file: 'DELETE /customers/15',
          lang: 'json',
          code: String.raw`{ "error": "You are not allowed to delete this customer." }`,
        },
      ],
    },
  },
  {
    id: 'parameters',
    filament: {
      examples: [
        {
          file: 'packages/schemas/src/Components/Component.php',
          lang: 'php',
          code: String.raw`protected function resolveDefaultClosureDependencyForEvaluationByName(string $parameterName): array
{
    return match ($parameterName) {
        'context', 'operation' => [$this->getContainer()->getOperation()],
        'get' => [$this->makeGetUtility()],
        'livewire' => [$this->getLivewire()],
        'model' => [$this->getModel()],
        'parentRepeaterItemIndex' => [$this->getParentRepeaterItemIndex()],
        'rawState' => [$this->getRawState()],
        'record' => [$this->getRecord()],
        'set' => [$this->makeSetUtility()],
        'state' => [$this->getState()],
        default => parent::resolveDefaultClosureDependencyForEvaluationByName($parameterName),
    };
}`,
        },
        {
          file: 'packages/forms/docs/01-overview.md',
          lang: 'php',
          code: String.raw`function ($state) {
    // ...
}`,
        },
      ],
      references: [
        ref('packages/forms/docs/01-overview.md', 'Field utility injection'),
        ref('packages/schemas/src/Components/Component.php', 'L110', '#L110'),
        ref('packages/support/src/Concerns/EvaluatesClosures.php', 'L43', '#L43'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'BlockCustomerAction.php',
          lang: 'php',
          excerpt: true,
          code: String.raw`public function visible(DataContext $context): bool
{
    return ! $context->model->blocked;
}

public function fields(FieldFactory $field, DataContext $context): array
{
    return [
        $field->textarea('reason')->required(),
    ];
}

public function submit(DataContext $context, NextStepFactory $nextStep): DoNothing
{
    $this->customers->block($context);

    return $nextStep->doNothing()->notify('Customer blocked.');
}`,
        },
      ],
    },
  },
  {
    id: 'pages',
    filament: {
      examples: [
        {
          file: 'php artisan make:filament-resource Customer',
          lang: 'text',
          code: String.raw`.
+-- Customers
|   +-- CustomerResource.php
|   +-- Pages
|   |   +-- CreateCustomer.php
|   |   +-- EditCustomer.php
|   |   +-- ListCustomers.php
|   +-- Schemas
|   |   +-- CustomerForm.php
|   +-- Tables
|   |   +-- CustomersTable.php`,
        },
        {
          file: 'docs/03-resources/04-editing-records.md',
          lang: 'php',
          excerpt: true,
          code: String.raw`use Filament\Resources\Pages\EditRecord;

class EditUser extends EditRecord
{
    // ...

    protected function beforeFill(): void
    {
        // Runs before the form fields are populated from the database.
    }
}`,
        },
      ],
      references: [
        ref('docs/03-resources/01-overview.md', 'Creating a resource'),
        ref('docs/03-resources/04-editing-records.md', 'Lifecycle hooks'),
        ref('docs/03-resources/12-custom-pages.md', 'Introduction'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'CustomerListPage.php',
          lang: 'php',
          code: String.raw`final class CustomerListPage extends Page
{
    public function title(DataContext $context): string
    {
        return 'Customers';
    }

    public function headerActions(ActionFactory $action, DataContext $context): array
    {
        return [
            $action->link('New customer', CustomerCreatePage::class),
        ];
    }

    public function blocks(BlockFactory $block, DataContext $context): array
    {
        return [
            $block->table(CustomerTable::class),
        ];
    }
}`,
        },
      ],
    },
  },
  {
    id: 'next-step',
    filament: {
      examples: [
        {
          file: 'docs/03-resources/03-creating-records.md',
          lang: 'php',
          code: String.raw`protected function getRedirectUrl(): string
{
    return $this->getResource()::getUrl('index');
}`,
        },
        {
          file: 'docs/03-resources/03-creating-records.md',
          lang: 'php',
          code: String.raw`use Filament\Panel;

public function panel(Panel $panel): Panel
{
    return $panel
        // ...
        ->resourceCreatePageRedirect('index') // or
        ->resourceCreatePageRedirect('view') // or
        ->resourceCreatePageRedirect('edit');
}`,
        },
      ],
      references: [
        ref('docs/03-resources/03-creating-records.md', 'Customizing redirects'),
        ref('packages/panels/src/Resources/Pages/CreateRecord.php', 'L344', '#L344'),
        ref('packages/actions/docs/04-create.md', 'successRedirectUrl()'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'CustomerCreatePage.php',
          lang: 'php',
          excerpt: true,
          code: String.raw`private function create(DataContext $context, NextStepFactory $nextStep): OpenInPage
{
    $customer = $this->customers->create($context);

    return $nextStep
        ->openInPage(CustomerEditPage::class, $customer)
        ->notify('Customer created.');
}`,
        },
        {
          file: 'onRowClick() of a table',
          lang: 'php',
          code: String.raw`public function onRowClick(DataContext $context, NextStepFactory $nextStep): OpenInPage|OpenInModal|OpenInSlideOver|DoNothing`,
        },
      ],
    },
  },
  {
    id: 'views',
    filament: {
      examples: [
        {
          file: 'packages/forms/docs/22-custom-fields.md',
          lang: 'blade',
          code: String.raw`<x-dynamic-component
    :component="$getFieldWrapperView()"
    :field="$field"
>
    {{ $get('email') }}
</x-dynamic-component>`,
        },
        {
          file: 'packages/forms/docs/22-custom-fields.md',
          lang: 'blade',
          code: String.raw`<x-dynamic-component
    :component="$getFieldWrapperView()"
    :field="$field"
>
    @if ($operation === 'create')
        This is a new conference.
    @else
        This is an existing conference.
    @endif
</x-dynamic-component>`,
        },
      ],
      references: [
        ref('packages/forms/docs/22-custom-fields.md', 'Custom field classes'),
        ref('docs/08-styling/02-css-hooks.md', 'Publishing Blade views'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'TextFieldViewData.php',
          lang: 'php',
          code: String.raw`final readonly class TextFieldViewData
{
    public function __construct(
        public FieldViewData $field,
        public ?string $placeholder,
    ) {}
}`,
        },
        {
          file: 'text.blade.php',
          lang: 'blade',
          code: String.raw`@php /** @var \Trama\Form\TextFieldViewData $data */ @endphp

<label for="{{ $data->field->name }}">{{ $data->field->label }}</label>

<input type="text"
       id="{{ $data->field->name }}"
       value="{{ $data->field->value }}"
       placeholder="{{ $data->placeholder }}"
       {{ $data->field->binding->writeInputAttribute() }}
       @required($data->field->required)
       @disabled($data->field->disabled)>

@foreach ($data->field->errors as $error)
    <p class="error">{{ $error }}</p>
@endforeach`,
        },
      ],
    },
  },
  {
    id: 'look',
    filament: {
      examples: [
        {
          file: 'docs/08-styling/01-overview.md',
          lang: 'php',
          code: String.raw`use Filament\Panel;
use Filament\Support\Colors\Color;

public function panel(Panel $panel): Panel
{
    return $panel
        // ...
        ->colors([
            'danger' => Color::Rose,
            'gray' => Color::Gray,
            'info' => Color::Blue,
            'primary' => Color::Indigo,
            'success' => Color::Emerald,
            'warning' => Color::Orange,
        ]);
}`,
        },
        {
          file: 'docs/08-styling/01-overview.md',
          lang: 'text',
          code: String.raw`php artisan make:filament-theme`,
        },
      ],
      references: [
        ref('docs/08-styling/01-overview.md', 'Changing the colors, Changing the font, Creating a custom theme'),
        ref('docs/08-styling/03-colors.md', 'Customizing the default colors'),
      ],
    },
    trama: {
      examples: [
        {
          file: 'DemoTheme.php',
          lang: 'php',
          excerpt: true,
          code: String.raw`final class DemoTheme extends TramaTheme
{
    public function primaryColor(): ColorScale
    {
        return new ColorScale(
            shade50: '#EEF2FF',
            shade100: '#E0E7FF',
            // shade200 to shade900, one argument each
            shade950: '#1E1B4B',
        );
    }

    public function bodyFont(): string
    {
        return 'IBM Plex Sans';
    }

    public function darkMode(): DarkMode
    {
        return DarkMode::AlwaysLight;
    }
}`,
        },
      ],
    },
  },
  {
    id: 'contract',
    filament: {
      examples: [
        {
          file: 'packages/tables/docs/09-custom-data.md',
          lang: 'php',
          code: String.raw`use Filament\Tables\Columns\IconColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Support\Facades\Http;

public function table(Table $table): Table
{
    return $table
        ->records(fn (): array => Http::baseUrl('https://dummyjson.com')
            ->get('products')
            ->collect('products')
            ->keyBy('id')
            ->all()
        )
        ->columns([
            TextColumn::make('title'),
            TextColumn::make('category'),
            TextColumn::make('price')
                ->money(),
        ]);
}`,
        },
      ],
      references: [ref('packages/tables/docs/09-custom-data.md', 'Using an external API as a table data source')],
    },
    trama: {
      examples: [
        {
          file: 'LegacyBillingApiContract.php',
          lang: 'php',
          excerpt: true,
          code: String.raw`final class LegacyBillingApiContract extends TramaApiContract
{
    public function baseUrl(): string
    {
        return $this->environment->string('BILLING_API_URL');
    }

    public function headers(Session $session): array
    {
        return ['X-Api-Key' => $this->environment->string('BILLING_API_KEY')];
    }

    public function listQuery(Criteria $criteria): array
    {
        return [
            ...$criteria->filters,
            'sort'   => ($criteria->orderDir === 'desc' ? '-' : '') . $criteria->orderBy,
            'limit'  => $criteria->pageSize,
            'offset' => ($criteria->page - 1) * $criteria->pageSize,
        ];
    }

    public function readList(array $body): ApiList
    {
        return new ApiList(items: $body['data'], pagination: null, can: []);
    }
}`,
        },
        {
          file: 'InvoiceSource.php',
          lang: 'php',
          code: String.raw`final class InvoiceSource extends Source
{
    protected function apiContract(): string
    {
        return LegacyBillingApiContract::class;
    }
}`,
        },
      ],
    },
  },
  {
    id: 'operation',
    filament: {
      // There is no Filament code for this row: its source has no call to a logger.
      examples: [],
      references: [],
    },
    trama: {
      examples: [
        {
          file: 'standard output',
          lang: 'json',
          code: String.raw`{"level":"error","time":"2026-11-24T14:02:12Z","trace_id":"9f2c1a","event":"api_error",
 "source":"CustomerSource","method":"DELETE","path":"/customers/15","status":409,
 "exception":"ConflictException","message":"Customer was changed by someone else."}`,
        },
        {
          file: 'what the person sees',
          lang: 'text',
          code: String.raw`Something went wrong. If you need help, quote the code c3a9f1.`,
        },
      ],
    },
  },
];
