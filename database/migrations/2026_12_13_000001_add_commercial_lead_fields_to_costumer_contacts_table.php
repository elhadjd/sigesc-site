<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('costumer_contacts')) {
            return;
        }

        Schema::table('costumer_contacts', function (Blueprint $table) {
            if (! Schema::hasColumn('costumer_contacts', 'uuid')) {
                $table->uuid('uuid')->nullable()->unique()->after('id');
            }
            if (! Schema::hasColumn('costumer_contacts', 'company_name')) {
                $table->string('company_name', 190)->nullable()->after('phone');
            }
            if (! Schema::hasColumn('costumer_contacts', 'nif')) {
                $table->string('nif', 40)->nullable()->after('company_name');
            }
            if (! Schema::hasColumn('costumer_contacts', 'lead_type')) {
                $table->string('lead_type', 40)->nullable()->index()->after('nif');
            }
            if (! Schema::hasColumn('costumer_contacts', 'product_slug')) {
                $table->string('product_slug', 64)->nullable()->index()->after('lead_type');
            }
            if (! Schema::hasColumn('costumer_contacts', 'plan_slug')) {
                $table->string('plan_slug', 64)->nullable()->after('product_slug');
            }
            if (! Schema::hasColumn('costumer_contacts', 'billing_cycle')) {
                $table->string('billing_cycle', 24)->nullable()->after('plan_slug');
            }
            if (! Schema::hasColumn('costumer_contacts', 'source_url')) {
                $table->string('source_url', 500)->nullable()->after('message');
            }
            if (! Schema::hasColumn('costumer_contacts', 'utm_source')) {
                $table->string('utm_source', 120)->nullable()->after('source_url');
            }
            if (! Schema::hasColumn('costumer_contacts', 'utm_medium')) {
                $table->string('utm_medium', 120)->nullable()->after('utm_source');
            }
            if (! Schema::hasColumn('costumer_contacts', 'utm_campaign')) {
                $table->string('utm_campaign', 160)->nullable()->after('utm_medium');
            }
            if (! Schema::hasColumn('costumer_contacts', 'utm_term')) {
                $table->string('utm_term', 160)->nullable()->after('utm_campaign');
            }
            if (! Schema::hasColumn('costumer_contacts', 'utm_content')) {
                $table->string('utm_content', 160)->nullable()->after('utm_term');
            }
            if (! Schema::hasColumn('costumer_contacts', 'gclid')) {
                $table->string('gclid', 190)->nullable()->after('utm_content');
            }
            if (! Schema::hasColumn('costumer_contacts', 'fbclid')) {
                $table->string('fbclid', 190)->nullable()->after('gclid');
            }
            if (! Schema::hasColumn('costumer_contacts', 'crm_sync_status')) {
                $table->string('crm_sync_status', 24)->default('pending')->index()->after('fbclid');
            }
            if (! Schema::hasColumn('costumer_contacts', 'crm_attempts')) {
                $table->unsignedSmallInteger('crm_attempts')->default(0)->after('crm_sync_status');
            }
            if (! Schema::hasColumn('costumer_contacts', 'crm_last_http_code')) {
                $table->unsignedSmallInteger('crm_last_http_code')->nullable()->after('crm_attempts');
            }
            if (! Schema::hasColumn('costumer_contacts', 'crm_last_error')) {
                $table->string('crm_last_error', 500)->nullable()->after('crm_last_http_code');
            }
            if (! Schema::hasColumn('costumer_contacts', 'crm_synced_at')) {
                $table->timestamp('crm_synced_at')->nullable()->after('crm_last_error');
            }
        });
    }

    public function down(): void
    {
        if (! Schema::hasTable('costumer_contacts')) {
            return;
        }

        $columns = [
            'uuid', 'company_name', 'nif', 'lead_type', 'product_slug', 'plan_slug',
            'billing_cycle', 'source_url', 'utm_source', 'utm_medium', 'utm_campaign',
            'utm_term', 'utm_content', 'gclid', 'fbclid', 'crm_sync_status',
            'crm_attempts', 'crm_last_http_code', 'crm_last_error', 'crm_synced_at',
        ];

        $existing = array_values(array_filter(
            $columns,
            fn (string $col) => Schema::hasColumn('costumer_contacts', $col)
        ));

        if ($existing !== []) {
            Schema::table('costumer_contacts', function (Blueprint $table) use ($existing) {
                $table->dropColumn($existing);
            });
        }
    }
};
