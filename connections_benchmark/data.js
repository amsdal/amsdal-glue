window.BENCHMARK_DATA = {
  "lastUpdate": 1797841396525,
  "repoUrl": "https://github.com/amsdal/amsdal-glue",
  "entries": {
    "Connections Benchmark": [
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3419d844b2ba7e855d5be9e8b58c7be28546d85b",
          "message": "Merge pull request #43 from amsdal/feature/benchmarks\n\nFix benchmark output file path",
          "timestamp": "2024-07-23T18:20:13+03:00",
          "tree_id": "b1f9f7457a2326d906c8caeb6885159c805f99b3",
          "url": "https://github.com/amsdal/amsdal-glue/commit/3419d844b2ba7e855d5be9e8b58c7be28546d85b"
        },
        "date": 1721748114394,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 14932.350588518677,
            "unit": "iter/sec",
            "range": "stddev: 0.0004387584761539383",
            "extra": "mean: 66.96869284390424 usec\nrounds: 2740"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4849.59554299711,
            "unit": "iter/sec",
            "range": "stddev: 0.0008263379790509849",
            "extra": "mean: 206.2027629178304 usec\nrounds: 2210"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 5853.05957056895,
            "unit": "iter/sec",
            "range": "stddev: 0.002343091023958274",
            "extra": "mean: 170.8508153630144 usec\nrounds: 2438"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 12028.571223971503,
            "unit": "iter/sec",
            "range": "stddev: 0.0008324930448025541",
            "extra": "mean: 83.13539333808156 usec\nrounds: 3443"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 14259.020188655337,
            "unit": "iter/sec",
            "range": "stddev: 0.00014160689103599787",
            "extra": "mean: 70.13104594631355 usec\nrounds: 3588"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 6279.537628104478,
            "unit": "iter/sec",
            "range": "stddev: 0.0010920635078956677",
            "extra": "mean: 159.24739355401508 usec\nrounds: 3392"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 12938.865108367947,
            "unit": "iter/sec",
            "range": "stddev: 0.000686371626061497",
            "extra": "mean: 77.28653105389206 usec\nrounds: 2717"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 10452.370587858673,
            "unit": "iter/sec",
            "range": "stddev: 0.00009743575731477043",
            "extra": "mean: 95.67207664465953 usec\nrounds: 486"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 6429.0986180416385,
            "unit": "iter/sec",
            "range": "stddev: 0.0007738435107141521",
            "extra": "mean: 155.54279991813362 usec\nrounds: 3564"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 6877.683895592542,
            "unit": "iter/sec",
            "range": "stddev: 0.0008629155389739635",
            "extra": "mean: 145.3977843676175 usec\nrounds: 3097"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 8134.442159559345,
            "unit": "iter/sec",
            "range": "stddev: 0.000779072934007033",
            "extra": "mean: 122.93405993732846 usec\nrounds: 3854"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 7073.368791831897,
            "unit": "iter/sec",
            "range": "stddev: 0.00018891492205522526",
            "extra": "mean: 141.37535160824197 usec\nrounds: 2324"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 5342.609629852759,
            "unit": "iter/sec",
            "range": "stddev: 0.0014770976019791169",
            "extra": "mean: 187.17444643762224 usec\nrounds: 2736"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 13679.933882820998,
            "unit": "iter/sec",
            "range": "stddev: 0.001382195163607279",
            "extra": "mean: 73.099768505152 usec\nrounds: 4345"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 11661.695519470779,
            "unit": "iter/sec",
            "range": "stddev: 0.001351939653794626",
            "extra": "mean: 85.75082399727935 usec\nrounds: 3980"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 10898.178107724898,
            "unit": "iter/sec",
            "range": "stddev: 0.0010271608533155452",
            "extra": "mean: 91.75845633236398 usec\nrounds: 3040"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 16503.528968155137,
            "unit": "iter/sec",
            "range": "stddev: 0.0006976974038864186",
            "extra": "mean: 60.593101143978295 usec\nrounds: 3796"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 10766.379808300837,
            "unit": "iter/sec",
            "range": "stddev: 0.0018357327674593255",
            "extra": "mean: 92.88173163174162 usec\nrounds: 4068"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 12839.943881629244,
            "unit": "iter/sec",
            "range": "stddev: 0.0013272931189691748",
            "extra": "mean: 77.88196032778231 usec\nrounds: 3826"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 21856.093303180387,
            "unit": "iter/sec",
            "range": "stddev: 0.00005650433654170533",
            "extra": "mean: 45.753831031389545 usec\nrounds: 2693"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 12467.284349193274,
            "unit": "iter/sec",
            "range": "stddev: 0.0014022868695419159",
            "extra": "mean: 80.20992960385213 usec\nrounds: 3352"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 15960.33633112997,
            "unit": "iter/sec",
            "range": "stddev: 0.0008930074085130142",
            "extra": "mean: 62.65532124467464 usec\nrounds: 4015"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114298238+ams-amsdal@users.noreply.github.com",
            "name": "ams-amsdal",
            "username": "ams-amsdal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bf719132f57962f32afa5c1ebd4c044c71b24706",
          "message": "Merge pull request #44 from amsdal/feature/google-site-verification\n\nAdded google site verification file",
          "timestamp": "2024-07-25T08:28:02-04:00",
          "tree_id": "73352afe7582621f3903ae38cff35253eef1aa36",
          "url": "https://github.com/amsdal/amsdal-glue/commit/bf719132f57962f32afa5c1ebd4c044c71b24706"
        },
        "date": 1721910522746,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 17092.737280581307,
            "unit": "iter/sec",
            "range": "stddev: 0.00007299879214603687",
            "extra": "mean: 58.50438016946991 usec\nrounds: 1602"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4946.2559425562085,
            "unit": "iter/sec",
            "range": "stddev: 0.0009930046429207063",
            "extra": "mean: 202.17312076317737 usec\nrounds: 2887"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 7148.669174172909,
            "unit": "iter/sec",
            "range": "stddev: 0.0010756710413892892",
            "extra": "mean: 139.88617680236945 usec\nrounds: 3246"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 8547.619630956075,
            "unit": "iter/sec",
            "range": "stddev: 0.0020085713676189173",
            "extra": "mean: 116.9916354698796 usec\nrounds: 2284"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 12410.464571747842,
            "unit": "iter/sec",
            "range": "stddev: 0.0005928892910700806",
            "extra": "mean: 80.57716084831173 usec\nrounds: 3935"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 8225.310797634167,
            "unit": "iter/sec",
            "range": "stddev: 0.0009095711891338139",
            "extra": "mean: 121.5759531284372 usec\nrounds: 2250"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 13578.682880424883,
            "unit": "iter/sec",
            "range": "stddev: 0.00016689318054312897",
            "extra": "mean: 73.64484529214586 usec\nrounds: 2831"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 7737.682837161704,
            "unit": "iter/sec",
            "range": "stddev: 0.0009021372469333154",
            "extra": "mean: 129.23765693746304 usec\nrounds: 3816"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 8368.522064463432,
            "unit": "iter/sec",
            "range": "stddev: 0.0006447955616009217",
            "extra": "mean: 119.49541296502721 usec\nrounds: 3056"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 7209.564067410721,
            "unit": "iter/sec",
            "range": "stddev: 0.0007162610634605669",
            "extra": "mean: 138.70464159133897 usec\nrounds: 3560"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 10550.712130697379,
            "unit": "iter/sec",
            "range": "stddev: 0.0007111729292445197",
            "extra": "mean: 94.78033213421605 usec\nrounds: 4161"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 8127.7938203928,
            "unit": "iter/sec",
            "range": "stddev: 0.0007159561168386318",
            "extra": "mean: 123.03461703112836 usec\nrounds: 3580"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 6501.043242220039,
            "unit": "iter/sec",
            "range": "stddev: 0.0008982586890397924",
            "extra": "mean: 153.82146568502293 usec\nrounds: 2978"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 13691.294388213058,
            "unit": "iter/sec",
            "range": "stddev: 0.0015102655161238073",
            "extra": "mean: 73.03911315068265 usec\nrounds: 4154"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 11841.613934825878,
            "unit": "iter/sec",
            "range": "stddev: 0.001265060022485241",
            "extra": "mean: 84.44794818542648 usec\nrounds: 2721"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 13409.840987686848,
            "unit": "iter/sec",
            "range": "stddev: 0.0003694919403579132",
            "extra": "mean: 74.57209976749296 usec\nrounds: 788"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 16277.046644975528,
            "unit": "iter/sec",
            "range": "stddev: 0.0005653142893981593",
            "extra": "mean: 61.43620656814204 usec\nrounds: 4251"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 13385.795879854199,
            "unit": "iter/sec",
            "range": "stddev: 0.0007236224730452871",
            "extra": "mean: 74.70605475950917 usec\nrounds: 3790"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 12950.152187648962,
            "unit": "iter/sec",
            "range": "stddev: 0.0013504553411561866",
            "extra": "mean: 77.21916974487272 usec\nrounds: 2028"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 22247.33449537606,
            "unit": "iter/sec",
            "range": "stddev: 0.0004794620543159024",
            "extra": "mean: 44.9492050478156 usec\nrounds: 4444"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 19142.768197287158,
            "unit": "iter/sec",
            "range": "stddev: 0.0007822116851480485",
            "extra": "mean: 52.23904869420694 usec\nrounds: 3849"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 16693.870361238332,
            "unit": "iter/sec",
            "range": "stddev: 0.0009250432002796389",
            "extra": "mean: 59.90222628791405 usec\nrounds: 3247"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114298238+ams-amsdal@users.noreply.github.com",
            "name": "ams-amsdal",
            "username": "ams-amsdal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f64d1a481e19502e0a132dbe560157d46f52a717",
          "message": "Merge pull request #45 from amsdal/feature/remove-google-site-verification\n\nDelete google72db79d9cefd572a.html",
          "timestamp": "2024-07-25T10:26:51-04:00",
          "tree_id": "b1f9f7457a2326d906c8caeb6885159c805f99b3",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f64d1a481e19502e0a132dbe560157d46f52a717"
        },
        "date": 1721917653009,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 19031.069548799136,
            "unit": "iter/sec",
            "range": "stddev: 0.0003245554640480211",
            "extra": "mean: 52.54565422273391 usec\nrounds: 2860"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 6658.265963007274,
            "unit": "iter/sec",
            "range": "stddev: 0.0006860892408248649",
            "extra": "mean: 150.189254312746 usec\nrounds: 1736"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 8425.276388974671,
            "unit": "iter/sec",
            "range": "stddev: 0.00118683837364019",
            "extra": "mean: 118.69046828049478 usec\nrounds: 1751"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 14567.93918311165,
            "unit": "iter/sec",
            "range": "stddev: 0.0006375016518406056",
            "extra": "mean: 68.64388898323259 usec\nrounds: 2393"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 12312.080292239192,
            "unit": "iter/sec",
            "range": "stddev: 0.0010000188509723916",
            "extra": "mean: 81.22104276970488 usec\nrounds: 4028"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 8845.145896478765,
            "unit": "iter/sec",
            "range": "stddev: 0.00018265086198521207",
            "extra": "mean: 113.05636014416652 usec\nrounds: 2309"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 11875.18214571955,
            "unit": "iter/sec",
            "range": "stddev: 0.0008377007537219083",
            "extra": "mean: 84.209234665125 usec\nrounds: 3974"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 9677.049012142941,
            "unit": "iter/sec",
            "range": "stddev: 0.0006793421932513292",
            "extra": "mean: 103.3372879216775 usec\nrounds: 3657"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 7936.555924800263,
            "unit": "iter/sec",
            "range": "stddev: 0.0006348271582672414",
            "extra": "mean: 125.99923814247762 usec\nrounds: 3444"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 8936.566969837293,
            "unit": "iter/sec",
            "range": "stddev: 0.0006177748824071234",
            "extra": "mean: 111.89979366519611 usec\nrounds: 3364"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 11803.806585122904,
            "unit": "iter/sec",
            "range": "stddev: 0.0005901364975879342",
            "extra": "mean: 84.71843322647833 usec\nrounds: 3943"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 6823.9767200803035,
            "unit": "iter/sec",
            "range": "stddev: 0.0015935483436176122",
            "extra": "mean: 146.54211774453887 usec\nrounds: 2563"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 7206.379374165662,
            "unit": "iter/sec",
            "range": "stddev: 0.0007898704083594057",
            "extra": "mean: 138.76593891031138 usec\nrounds: 2786"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 22505.13995468248,
            "unit": "iter/sec",
            "range": "stddev: 0.000034025560210271984",
            "extra": "mean: 44.43429376638635 usec\nrounds: 1790"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 7987.503328726624,
            "unit": "iter/sec",
            "range": "stddev: 0.0023537152083207154",
            "extra": "mean: 125.19556597911566 usec\nrounds: 1711"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 12595.718933429853,
            "unit": "iter/sec",
            "range": "stddev: 0.0006439920680174022",
            "extra": "mean: 79.39205418008616 usec\nrounds: 3417"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 11968.006932718738,
            "unit": "iter/sec",
            "range": "stddev: 0.0008146552471261491",
            "extra": "mean: 83.55610133097014 usec\nrounds: 4142"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 12511.401016520082,
            "unit": "iter/sec",
            "range": "stddev: 0.0010186012907225403",
            "extra": "mean: 79.92709998501348 usec\nrounds: 4082"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 14595.441629173922,
            "unit": "iter/sec",
            "range": "stddev: 0.0012394825350714783",
            "extra": "mean: 68.51454210204658 usec\nrounds: 3846"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 19692.83772412713,
            "unit": "iter/sec",
            "range": "stddev: 0.0007137336536914187",
            "extra": "mean: 50.779883224997434 usec\nrounds: 4064"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 19263.282104994312,
            "unit": "iter/sec",
            "range": "stddev: 0.0006505315316849991",
            "extra": "mean: 51.9122335721146 usec\nrounds: 4015"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 22910.75521407579,
            "unit": "iter/sec",
            "range": "stddev: 0.000057178067350342954",
            "extra": "mean: 43.64762272810742 usec\nrounds: 2951"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2fb3c979e2df611e87c5b52afba753aa15c05e5e",
          "message": "Merge pull request #39 from amsdal/feature/fixes\n\nFeature/fixes",
          "timestamp": "2024-07-29T16:08:48+03:00",
          "tree_id": "25a6e092a5b05cde5437edfb4eb83e3335cf98eb",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2fb3c979e2df611e87c5b52afba753aa15c05e5e"
        },
        "date": 1722258594601,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 22236.91941606165,
            "unit": "iter/sec",
            "range": "stddev: 0.00022534930175174982",
            "extra": "mean: 44.97025785314954 usec\nrounds: 1013"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 8508.599138652298,
            "unit": "iter/sec",
            "range": "stddev: 0.0005864920635074544",
            "extra": "mean: 117.52815988912518 usec\nrounds: 2076"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 10785.715073556143,
            "unit": "iter/sec",
            "range": "stddev: 0.0007947802046331334",
            "extra": "mean: 92.71522501570139 usec\nrounds: 3937"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 15177.803645087153,
            "unit": "iter/sec",
            "range": "stddev: 0.0008740125863207516",
            "extra": "mean: 65.88568566201516 usec\nrounds: 2307"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 20237.23818787714,
            "unit": "iter/sec",
            "range": "stddev: 0.0004467349755641742",
            "extra": "mean: 49.413857301884065 usec\nrounds: 9715"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 9907.626694807435,
            "unit": "iter/sec",
            "range": "stddev: 0.000847610375127883",
            "extra": "mean: 100.93234543486562 usec\nrounds: 5670"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 15765.866547498952,
            "unit": "iter/sec",
            "range": "stddev: 0.0005704667799210182",
            "extra": "mean: 63.42816596773977 usec\nrounds: 11160"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 11181.680250914183,
            "unit": "iter/sec",
            "range": "stddev: 0.0009402586268458702",
            "extra": "mean: 89.43199747803938 usec\nrounds: 4790"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 10560.767201881948,
            "unit": "iter/sec",
            "range": "stddev: 0.00015329679290521583",
            "extra": "mean: 94.69009030156427 usec\nrounds: 3562"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 11243.539949970671,
            "unit": "iter/sec",
            "range": "stddev: 0.000600926318463414",
            "extra": "mean: 88.93996058622164 usec\nrounds: 7337"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 13111.1215391941,
            "unit": "iter/sec",
            "range": "stddev: 0.0008766118793970339",
            "extra": "mean: 76.27112577750285 usec\nrounds: 9283"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 8647.058005092997,
            "unit": "iter/sec",
            "range": "stddev: 0.00023458649478922148",
            "extra": "mean: 115.64626944921775 usec\nrounds: 4105"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 7283.812288759804,
            "unit": "iter/sec",
            "range": "stddev: 0.00251910352408195",
            "extra": "mean: 137.29074286320844 usec\nrounds: 3120"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 20305.042088713213,
            "unit": "iter/sec",
            "range": "stddev: 0.0009975046002292992",
            "extra": "mean: 49.248851375484776 usec\nrounds: 2922"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 31091.170736719083,
            "unit": "iter/sec",
            "range": "stddev: 0.00006650986748731508",
            "extra": "mean: 32.163472018086054 usec\nrounds: 2796"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 18426.401615373987,
            "unit": "iter/sec",
            "range": "stddev: 0.0010315968540002406",
            "extra": "mean: 54.269955733823494 usec\nrounds: 2178"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 24478.82752811921,
            "unit": "iter/sec",
            "range": "stddev: 0.00015604809539241748",
            "extra": "mean: 40.85162979522954 usec\nrounds: 4370"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17297.45426951285,
            "unit": "iter/sec",
            "range": "stddev: 0.001100330815385297",
            "extra": "mean: 57.81197535885511 usec\nrounds: 4197"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 21168.917699073478,
            "unit": "iter/sec",
            "range": "stddev: 0.0008431612469312656",
            "extra": "mean: 47.23907070807725 usec\nrounds: 3863"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37670.201005605566,
            "unit": "iter/sec",
            "range": "stddev: 0.000045231473082822714",
            "extra": "mean: 26.546181684859967 usec\nrounds: 1963"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35313.207077725645,
            "unit": "iter/sec",
            "range": "stddev: 0.00005731088279801849",
            "extra": "mean: 28.31801704668069 usec\nrounds: 1795"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34456.4794188783,
            "unit": "iter/sec",
            "range": "stddev: 0.00006605682909775632",
            "extra": "mean: 29.02211766452587 usec\nrounds: 2228"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "114298238+ams-amsdal@users.noreply.github.com",
            "name": "ams-amsdal",
            "username": "ams-amsdal"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "29e83158fa50c385e4d73b96af08545519f85d16",
          "message": "Merge pull request #50 from amsdal/docs/update-readme-add-benchmarking\n\nUpdate README.md, add benchmarking",
          "timestamp": "2024-07-29T13:20:20-04:00",
          "tree_id": "b7e858680ac1d48a66baa801d4f79e2ef4ef4e65",
          "url": "https://github.com/amsdal/amsdal-glue/commit/29e83158fa50c385e4d73b96af08545519f85d16"
        },
        "date": 1722273645971,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 13156.33271911668,
            "unit": "iter/sec",
            "range": "stddev: 0.0001578580796349302",
            "extra": "mean: 76.00902328556649 usec\nrounds: 2095"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4911.234247932994,
            "unit": "iter/sec",
            "range": "stddev: 0.0011736370198682563",
            "extra": "mean: 203.6148042461776 usec\nrounds: 1257"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 13455.251039434279,
            "unit": "iter/sec",
            "range": "stddev: 0.0006052285159020938",
            "extra": "mean: 74.32042680357488 usec\nrounds: 3849"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 17606.458000073184,
            "unit": "iter/sec",
            "range": "stddev: 0.0007572739846879481",
            "extra": "mean: 56.797341066320286 usec\nrounds: 3177"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 16016.759738038878,
            "unit": "iter/sec",
            "range": "stddev: 0.0004597693936267773",
            "extra": "mean: 62.43460077790004 usec\nrounds: 9302"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 9286.89164603652,
            "unit": "iter/sec",
            "range": "stddev: 0.0008751226379219172",
            "extra": "mean: 107.67865483030398 usec\nrounds: 3801"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 11848.699852195712,
            "unit": "iter/sec",
            "range": "stddev: 0.000889089507368525",
            "extra": "mean: 84.3974454981816 usec\nrounds: 6072"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 9466.002087998339,
            "unit": "iter/sec",
            "range": "stddev: 0.0007926317477901668",
            "extra": "mean: 105.6412190388031 usec\nrounds: 6559"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 8705.859341103938,
            "unit": "iter/sec",
            "range": "stddev: 0.0009054928044000427",
            "extra": "mean: 114.86516848240232 usec\nrounds: 5525"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 10851.07446294806,
            "unit": "iter/sec",
            "range": "stddev: 0.0006275753758517239",
            "extra": "mean: 92.15677243894946 usec\nrounds: 7324"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 16206.681945244105,
            "unit": "iter/sec",
            "range": "stddev: 0.0005072288146593734",
            "extra": "mean: 61.702944710002946 usec\nrounds: 8349"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 11985.55180294181,
            "unit": "iter/sec",
            "range": "stddev: 0.0006515993357432802",
            "extra": "mean: 83.43378898538101 usec\nrounds: 6252"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 9820.397855951102,
            "unit": "iter/sec",
            "range": "stddev: 0.0011200059410414966",
            "extra": "mean: 101.82886830740834 usec\nrounds: 3201"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 25520.30884736055,
            "unit": "iter/sec",
            "range": "stddev: 0.0006514391862229044",
            "extra": "mean: 39.18447876086051 usec\nrounds: 4709"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 33717.98607775599,
            "unit": "iter/sec",
            "range": "stddev: 0.00010052417300014325",
            "extra": "mean: 29.65776181572445 usec\nrounds: 4698"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 23010.699122464863,
            "unit": "iter/sec",
            "range": "stddev: 0.0008812262379002267",
            "extra": "mean: 43.45804508928288 usec\nrounds: 3291"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 26264.795369411906,
            "unit": "iter/sec",
            "range": "stddev: 0.0005887017329766615",
            "extra": "mean: 38.07377845268135 usec\nrounds: 4554"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 34094.86679900115,
            "unit": "iter/sec",
            "range": "stddev: 0.000033059565318103144",
            "extra": "mean: 29.329928340687815 usec\nrounds: 4746"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 17772.839102662027,
            "unit": "iter/sec",
            "range": "stddev: 0.0009011710905480738",
            "extra": "mean: 56.26563061892681 usec\nrounds: 4286"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 17206.834437615853,
            "unit": "iter/sec",
            "range": "stddev: 0.000662288562416348",
            "extra": "mean: 58.11644225586901 usec\nrounds: 4743"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 31738.018573292287,
            "unit": "iter/sec",
            "range": "stddev: 0.00006731901644163052",
            "extra": "mean: 31.50795307812648 usec\nrounds: 2554"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 18265.272512183757,
            "unit": "iter/sec",
            "range": "stddev: 0.0010461813998308889",
            "extra": "mean: 54.74870409587128 usec\nrounds: 3167"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "618919d5e493dca1d6dab0bd1b9ec708a5f8c433",
          "message": "Merge pull request #52 from amsdal/feature/namespaces\n\nFeature/namespaces",
          "timestamp": "2024-07-31T21:21:55+03:00",
          "tree_id": "e185fe510c45d69fdb6816779d62fef82d3af6f3",
          "url": "https://github.com/amsdal/amsdal-glue/commit/618919d5e493dca1d6dab0bd1b9ec708a5f8c433"
        },
        "date": 1722450142041,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 16312.690283750546,
            "unit": "iter/sec",
            "range": "stddev: 0.00010371049437739866",
            "extra": "mean: 61.301966910762935 usec\nrounds: 2090"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4957.862738714556,
            "unit": "iter/sec",
            "range": "stddev: 0.0008269833270967935",
            "extra": "mean: 201.6998155659456 usec\nrounds: 1884"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 7002.589094344397,
            "unit": "iter/sec",
            "range": "stddev: 0.0016705855498097418",
            "extra": "mean: 142.80432373329523 usec\nrounds: 1853"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 16891.679856036495,
            "unit": "iter/sec",
            "range": "stddev: 0.00026759675614745665",
            "extra": "mean: 59.200743118668264 usec\nrounds: 3799"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 16825.351470175792,
            "unit": "iter/sec",
            "range": "stddev: 0.0009739795903540419",
            "extra": "mean: 59.4341224771783 usec\nrounds: 7021"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 11799.992201946043,
            "unit": "iter/sec",
            "range": "stddev: 0.0007054758051874686",
            "extra": "mean: 84.74581871631077 usec\nrounds: 6823"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 22523.930204059903,
            "unit": "iter/sec",
            "range": "stddev: 0.000046547843769971536",
            "extra": "mean: 44.39722512635702 usec\nrounds: 3459"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 9335.86507037998,
            "unit": "iter/sec",
            "range": "stddev: 0.0014100309123570153",
            "extra": "mean: 107.11380171642723 usec\nrounds: 2172"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 7500.929521821653,
            "unit": "iter/sec",
            "range": "stddev: 0.0005727920931782544",
            "extra": "mean: 133.31681054872024 usec\nrounds: 6683"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 7791.410585504101,
            "unit": "iter/sec",
            "range": "stddev: 0.001229983270587126",
            "extra": "mean: 128.34646422824866 usec\nrounds: 6423"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 15147.282265047097,
            "unit": "iter/sec",
            "range": "stddev: 0.000490531552072565",
            "extra": "mean: 66.01844360605442 usec\nrounds: 9854"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 11256.23971891377,
            "unit": "iter/sec",
            "range": "stddev: 0.0006731789787844687",
            "extra": "mean: 88.83961473561264 usec\nrounds: 6595"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 6273.211818089874,
            "unit": "iter/sec",
            "range": "stddev: 0.0017713515182943092",
            "extra": "mean: 159.4079761688151 usec\nrounds: 1713"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 26635.58894083825,
            "unit": "iter/sec",
            "range": "stddev: 0.0005446794070837394",
            "extra": "mean: 37.54375404355256 usec\nrounds: 5031"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 43495.67037975332,
            "unit": "iter/sec",
            "range": "stddev: 0.000041463276962439785",
            "extra": "mean: 22.9907940553432 usec\nrounds: 4279"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 22564.254605576072,
            "unit": "iter/sec",
            "range": "stddev: 0.0008844129157717473",
            "extra": "mean: 44.3178831953474 usec\nrounds: 4580"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 25065.77771117995,
            "unit": "iter/sec",
            "range": "stddev: 0.000930583830965818",
            "extra": "mean: 39.89503184471214 usec\nrounds: 4421"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 26523.85707864414,
            "unit": "iter/sec",
            "range": "stddev: 0.00017340276207232884",
            "extra": "mean: 37.70190726917906 usec\nrounds: 3900"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 21312.11104197007,
            "unit": "iter/sec",
            "range": "stddev: 0.0007659671983499741",
            "extra": "mean: 46.9216774457816 usec\nrounds: 4365"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 21354.056647515295,
            "unit": "iter/sec",
            "range": "stddev: 0.00005568748351770502",
            "extra": "mean: 46.829509563765136 usec\nrounds: 2122"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 10766.37975136164,
            "unit": "iter/sec",
            "range": "stddev: 0.0010745408363957126",
            "extra": "mean: 92.88173212295698 usec\nrounds: 3219"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 16068.934408308276,
            "unit": "iter/sec",
            "range": "stddev: 0.00022866663987600332",
            "extra": "mean: 62.23188013531006 usec\nrounds: 3980"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "97db4e2c17fb242b15c8543527393b4c381bef62",
          "message": "Merge pull request #54 from amsdal/fixes/psycopg-dep-fix-during-import\n\nFixed psycopg dep import in amsdal_glue.__init__",
          "timestamp": "2024-08-01T14:54:57+03:00",
          "tree_id": "3bfea135dc0031962b5987ac98372a912117d853",
          "url": "https://github.com/amsdal/amsdal-glue/commit/97db4e2c17fb242b15c8543527393b4c381bef62"
        },
        "date": 1722513361400,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 8716.708217132928,
            "unit": "iter/sec",
            "range": "stddev: 0.00004933688374961259",
            "extra": "mean: 114.72220649011433 usec\nrounds: 8"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4885.30260381316,
            "unit": "iter/sec",
            "range": "stddev: 0.0006263572999197418",
            "extra": "mean: 204.69561071190614 usec\nrounds: 1510"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 6635.956555935106,
            "unit": "iter/sec",
            "range": "stddev: 0.0011882152736285832",
            "extra": "mean: 150.6941752211464 usec\nrounds: 3031"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 11436.177019054934,
            "unit": "iter/sec",
            "range": "stddev: 0.00017154299168851603",
            "extra": "mean: 87.44180842372431 usec\nrounds: 2058"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 13424.074325867348,
            "unit": "iter/sec",
            "range": "stddev: 0.0005642993369165428",
            "extra": "mean: 74.49303212461083 usec\nrounds: 5806"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 8654.668516473226,
            "unit": "iter/sec",
            "range": "stddev: 0.0009604980938295448",
            "extra": "mean: 115.54457551974498 usec\nrounds: 3634"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 16452.01087693325,
            "unit": "iter/sec",
            "range": "stddev: 0.0004594164515302232",
            "extra": "mean: 60.78284335455081 usec\nrounds: 12415"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 8055.399269303103,
            "unit": "iter/sec",
            "range": "stddev: 0.0014624835989039972",
            "extra": "mean: 124.140339487668 usec\nrounds: 4311"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 6844.053618084486,
            "unit": "iter/sec",
            "range": "stddev: 0.0010319982106626914",
            "extra": "mean: 146.11223929596858 usec\nrounds: 5188"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 8492.239356841748,
            "unit": "iter/sec",
            "range": "stddev: 0.001228055072566545",
            "extra": "mean: 117.75457072984558 usec\nrounds: 6647"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 11781.932468739891,
            "unit": "iter/sec",
            "range": "stddev: 0.0013230225175649645",
            "extra": "mean: 84.8757198917261 usec\nrounds: 5175"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 7783.614908273641,
            "unit": "iter/sec",
            "range": "stddev: 0.00041966430000421406",
            "extra": "mean: 128.47500959188562 usec\nrounds: 3103"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 6446.435051285292,
            "unit": "iter/sec",
            "range": "stddev: 0.0013583242840668533",
            "extra": "mean: 155.12449781071166 usec\nrounds: 1639"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 27014.170763028662,
            "unit": "iter/sec",
            "range": "stddev: 0.0005944618649034061",
            "extra": "mean: 37.017608601504456 usec\nrounds: 4487"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 24911.34393624782,
            "unit": "iter/sec",
            "range": "stddev: 0.00018582847319422523",
            "extra": "mean: 40.14235452567965 usec\nrounds: 4696"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 12731.07740218625,
            "unit": "iter/sec",
            "range": "stddev: 0.0017073929818126536",
            "extra": "mean: 78.54794754670759 usec\nrounds: 1782"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 35480.8492368142,
            "unit": "iter/sec",
            "range": "stddev: 0.000054713283033644864",
            "extra": "mean: 28.18421828986045 usec\nrounds: 1937"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 23702.837349652473,
            "unit": "iter/sec",
            "range": "stddev: 0.0008711115453770025",
            "extra": "mean: 42.189041980438766 usec\nrounds: 4545"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 32276.833271510277,
            "unit": "iter/sec",
            "range": "stddev: 0.00004096138120210762",
            "extra": "mean: 30.981973714337947 usec\nrounds: 2740"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 21053.434021287663,
            "unit": "iter/sec",
            "range": "stddev: 0.00004786682662123441",
            "extra": "mean: 47.49818955847652 usec\nrounds: 2963"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 12229.15952288202,
            "unit": "iter/sec",
            "range": "stddev: 0.0015420975854940372",
            "extra": "mean: 81.77176838104832 usec\nrounds: 3313"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 18584.36179513787,
            "unit": "iter/sec",
            "range": "stddev: 0.000056598974963303534",
            "extra": "mean: 53.80868124627368 usec\nrounds: 3016"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fbbf6b1cf9b65c33adba813f367f662d7542a971",
          "message": "Merge pull request #53 from amsdal/change_logs\n\nadded change logs",
          "timestamp": "2024-08-01T18:43:48+03:00",
          "tree_id": "6a9e3397c92c31f45a61d1143859e60c5dca7d94",
          "url": "https://github.com/amsdal/amsdal-glue/commit/fbbf6b1cf9b65c33adba813f367f662d7542a971"
        },
        "date": 1722527093439,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 7349.163131845333,
            "unit": "iter/sec",
            "range": "stddev: 0.00012349964733862628",
            "extra": "mean: 136.0699146365126 usec\nrounds: 6"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4004.216940879329,
            "unit": "iter/sec",
            "range": "stddev: 0.0009719883973007312",
            "extra": "mean: 249.7367187554027 usec\nrounds: 1790"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 8571.968930904659,
            "unit": "iter/sec",
            "range": "stddev: 0.0008938626358969132",
            "extra": "mean: 116.65931223743517 usec\nrounds: 2747"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 17338.649556406588,
            "unit": "iter/sec",
            "range": "stddev: 0.00008035807685600609",
            "extra": "mean: 57.67461858818771 usec\nrounds: 3408"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 12087.808239899885,
            "unit": "iter/sec",
            "range": "stddev: 0.0012461657034107212",
            "extra": "mean: 82.72798344857614 usec\nrounds: 8662"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 8886.485888651221,
            "unit": "iter/sec",
            "range": "stddev: 0.0007046581640579106",
            "extra": "mean: 112.53042119574881 usec\nrounds: 6522"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 17369.952199366868,
            "unit": "iter/sec",
            "range": "stddev: 0.0001782987638466997",
            "extra": "mean: 57.570682320959406 usec\nrounds: 5218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 10203.288906367125,
            "unit": "iter/sec",
            "range": "stddev: 0.0011661370276906157",
            "extra": "mean: 98.00761393475523 usec\nrounds: 6045"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 9851.175146377736,
            "unit": "iter/sec",
            "range": "stddev: 0.000111049333979768",
            "extra": "mean: 101.51073198284355 usec\nrounds: 5528"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 8410.691634358554,
            "unit": "iter/sec",
            "range": "stddev: 0.0014574216322853482",
            "extra": "mean: 118.89628623583054 usec\nrounds: 5587"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 12572.221875195704,
            "unit": "iter/sec",
            "range": "stddev: 0.0007673254980375275",
            "extra": "mean: 79.54043524899481 usec\nrounds: 8766"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 8400.879781844606,
            "unit": "iter/sec",
            "range": "stddev: 0.0008225257073847136",
            "extra": "mean: 119.0351517898316 usec\nrounds: 6142"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 11425.825901795677,
            "unit": "iter/sec",
            "range": "stddev: 0.00007467299930582255",
            "extra": "mean: 87.52102549040595 usec\nrounds: 2024"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 25153.171008794645,
            "unit": "iter/sec",
            "range": "stddev: 0.000938885749244293",
            "extra": "mean: 39.75641876924211 usec\nrounds: 4886"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 24599.120708116247,
            "unit": "iter/sec",
            "range": "stddev: 0.0006392185833933539",
            "extra": "mean: 40.65185954675442 usec\nrounds: 5031"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 33692.327806139125,
            "unit": "iter/sec",
            "range": "stddev: 0.00004465315117178024",
            "extra": "mean: 29.68034757805569 usec\nrounds: 4657"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 20703.130426321768,
            "unit": "iter/sec",
            "range": "stddev: 0.0011999436317408063",
            "extra": "mean: 48.30187413245531 usec\nrounds: 3238"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 21304.872119418447,
            "unit": "iter/sec",
            "range": "stddev: 0.0006841682781482323",
            "extra": "mean: 46.937620390058306 usec\nrounds: 4020"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 33332.90452584623,
            "unit": "iter/sec",
            "range": "stddev: 0.00003894505440527275",
            "extra": "mean: 30.000385931703104 usec\nrounds: 2216"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 13792.0808305384,
            "unit": "iter/sec",
            "range": "stddev: 0.00018344842288293498",
            "extra": "mean: 72.50537553302341 usec\nrounds: 3138"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 11093.314086595161,
            "unit": "iter/sec",
            "range": "stddev: 0.00137347391632102",
            "extra": "mean: 90.14438716815664 usec\nrounds: 3850"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 13832.544037718098,
            "unit": "iter/sec",
            "range": "stddev: 0.00026716561630298215",
            "extra": "mean: 72.29328150145301 usec\nrounds: 2427"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "46465c1fcde6293d2ae88e92b522821acc006899",
          "message": "Merge pull request #55 from amsdal/change_logs\n\nadded towncrier to dependencies",
          "timestamp": "2024-08-02T10:26:04+03:00",
          "tree_id": "176091e924bdb9adf9d502daa72462cde83e38a6",
          "url": "https://github.com/amsdal/amsdal-glue/commit/46465c1fcde6293d2ae88e92b522821acc006899"
        },
        "date": 1722583632915,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 23640.959054134262,
            "unit": "iter/sec",
            "range": "stddev: 0.000015028212191167697",
            "extra": "mean: 42.29946838070949 usec\nrounds: 6"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 4870.41065472,
            "unit": "iter/sec",
            "range": "stddev: 0.0009049564970810484",
            "extra": "mean: 205.32149563833647 usec\nrounds: 1377"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 11710.46382376243,
            "unit": "iter/sec",
            "range": "stddev: 0.00016760556638437793",
            "extra": "mean: 85.39371412179574 usec\nrounds: 1208"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 16198.385979217623,
            "unit": "iter/sec",
            "range": "stddev: 0.0009002266622559695",
            "extra": "mean: 61.73454573085187 usec\nrounds: 3709"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 19053.214177430553,
            "unit": "iter/sec",
            "range": "stddev: 0.00045332656379552084",
            "extra": "mean: 52.48458295212721 usec\nrounds: 7865"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 8864.509700761271,
            "unit": "iter/sec",
            "range": "stddev: 0.0008728607715098405",
            "extra": "mean: 112.80939767194586 usec\nrounds: 6034"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 17085.624855152993,
            "unit": "iter/sec",
            "range": "stddev: 0.0006406751855374878",
            "extra": "mean: 58.52873444651348 usec\nrounds: 9258"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 9198.90738236188,
            "unit": "iter/sec",
            "range": "stddev: 0.0010767443401426692",
            "extra": "mean: 108.7085627057638 usec\nrounds: 3118"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 7014.142962865743,
            "unit": "iter/sec",
            "range": "stddev: 0.0007028423358281084",
            "extra": "mean: 142.56909294466868 usec\nrounds: 4939"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 7962.397897763129,
            "unit": "iter/sec",
            "range": "stddev: 0.00036642155022740793",
            "extra": "mean: 125.59030744757548 usec\nrounds: 4381"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 10512.849703969227,
            "unit": "iter/sec",
            "range": "stddev: 0.0016755746202692609",
            "extra": "mean: 95.12168709331405 usec\nrounds: 2741"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 7735.729869076081,
            "unit": "iter/sec",
            "range": "stddev: 0.00030652009278732786",
            "extra": "mean: 129.2702843719432 usec\nrounds: 1569"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 7946.58189390683,
            "unit": "iter/sec",
            "range": "stddev: 0.0003919265952226601",
            "extra": "mean: 125.84026860237434 usec\nrounds: 1724"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 41081.19292947642,
            "unit": "iter/sec",
            "range": "stddev: 0.000036749709140225453",
            "extra": "mean: 24.342038988903944 usec\nrounds: 2923"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 28885.785332291358,
            "unit": "iter/sec",
            "range": "stddev: 0.0005773776543238641",
            "extra": "mean: 34.61910377358174 usec\nrounds: 5069"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 39417.62270685119,
            "unit": "iter/sec",
            "range": "stddev: 0.000033197024517551246",
            "extra": "mean: 25.369363531560463 usec\nrounds: 4297"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 24330.49564032545,
            "unit": "iter/sec",
            "range": "stddev: 0.0012067953112953412",
            "extra": "mean: 41.10068347077141 usec\nrounds: 4740"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 24338.584261913555,
            "unit": "iter/sec",
            "range": "stddev: 0.0007379480045519077",
            "extra": "mean: 41.087024176868766 usec\nrounds: 3279"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 29050.06534568439,
            "unit": "iter/sec",
            "range": "stddev: 0.00012175273829289664",
            "extra": "mean: 34.4233304848162 usec\nrounds: 3827"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 15733.787700874853,
            "unit": "iter/sec",
            "range": "stddev: 0.0008599970739773874",
            "extra": "mean: 63.55748653862899 usec\nrounds: 3502"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 18013.516091699446,
            "unit": "iter/sec",
            "range": "stddev: 0.00008241938045151544",
            "extra": "mean: 55.5138705241891 usec\nrounds: 3731"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 8648.40947151146,
            "unit": "iter/sec",
            "range": "stddev: 0.002324448141653864",
            "extra": "mean: 115.62819768121277 usec\nrounds: 1725"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01711e3ce02984df7d812fd0be75d8502cb2d1de",
          "message": "Merge pull request #46 from amsdal/feature/api-server\n\nAPI Server",
          "timestamp": "2024-08-02T14:53:45+03:00",
          "tree_id": "b8134454a78d12f92b4dc6b2369b31eda6ae3581",
          "url": "https://github.com/amsdal/amsdal-glue/commit/01711e3ce02984df7d812fd0be75d8502cb2d1de"
        },
        "date": 1722599693968,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 12934.18853729196,
            "unit": "iter/sec",
            "range": "stddev: 0.000019744492699081047",
            "extra": "mean: 77.31447528515542 usec\nrounds: 7"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 715.5479268162156,
            "unit": "iter/sec",
            "range": "stddev: 0.0005731526950761086",
            "extra": "mean: 1.3975304274158624 msec\nrounds: 655"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 131.11678711022714,
            "unit": "iter/sec",
            "range": "stddev: 0.0029395779613463464",
            "extra": "mean: 7.626788468812318 msec\nrounds: 85"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 13.595300645442853,
            "unit": "iter/sec",
            "range": "stddev: 0.01266921703240999",
            "extra": "mean: 73.55482795705589 msec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 5885.815518667834,
            "unit": "iter/sec",
            "range": "stddev: 0.0006600344910655319",
            "extra": "mean: 169.89999037997964 usec\nrounds: 3080"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 7958.562993452193,
            "unit": "iter/sec",
            "range": "stddev: 0.000949678917548173",
            "extra": "mean: 125.65082425341576 usec\nrounds: 2919"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 15523.592325441168,
            "unit": "iter/sec",
            "range": "stddev: 0.000714173563389617",
            "extra": "mean: 64.41807920716448 usec\nrounds: 3520"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 17117.271261910562,
            "unit": "iter/sec",
            "range": "stddev: 0.00042295343035057115",
            "extra": "mean: 58.4205265371476 usec\nrounds: 10088"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 9544.524049429348,
            "unit": "iter/sec",
            "range": "stddev: 0.0008070529612046622",
            "extra": "mean: 104.77211800412283 usec\nrounds: 5550"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 17464.85870796778,
            "unit": "iter/sec",
            "range": "stddev: 0.0006176985209526498",
            "extra": "mean: 57.257835103113784 usec\nrounds: 12103"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 11681.049153266864,
            "unit": "iter/sec",
            "range": "stddev: 0.0009991021982340403",
            "extra": "mean: 85.60874857035662 usec\nrounds: 6299"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 8486.623164998233,
            "unit": "iter/sec",
            "range": "stddev: 0.0005231287700872981",
            "extra": "mean: 117.83249716145588 usec\nrounds: 6346"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 9465.554986779303,
            "unit": "iter/sec",
            "range": "stddev: 0.0007009379007954607",
            "extra": "mean: 105.64620895412013 usec\nrounds: 3789"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 16310.492883381874,
            "unit": "iter/sec",
            "range": "stddev: 0.0004228846908313876",
            "extra": "mean: 61.31022570255133 usec\nrounds: 7509"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 10266.585361693784,
            "unit": "iter/sec",
            "range": "stddev: 0.0006874706535145892",
            "extra": "mean: 97.40336877060942 usec\nrounds: 4118"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 9526.353991095304,
            "unit": "iter/sec",
            "range": "stddev: 0.0008638685397858229",
            "extra": "mean: 104.97195474099989 usec\nrounds: 3188"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 30219.73396543306,
            "unit": "iter/sec",
            "range": "stddev: 0.0001760187022431684",
            "extra": "mean: 33.09095973987902 usec\nrounds: 4840"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 27719.648505304693,
            "unit": "iter/sec",
            "range": "stddev: 0.00009986456872751466",
            "extra": "mean: 36.07549351892506 usec\nrounds: 1542"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 23973.78161648634,
            "unit": "iter/sec",
            "range": "stddev: 0.0009432270240930434",
            "extra": "mean: 41.71223447335976 usec\nrounds: 4721"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 27163.54440816848,
            "unit": "iter/sec",
            "range": "stddev: 0.0007088456988071282",
            "extra": "mean: 36.81404698052899 usec\nrounds: 3153"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 31640.30887386523,
            "unit": "iter/sec",
            "range": "stddev: 0.00010460475406353095",
            "extra": "mean: 31.605254044343294 usec\nrounds: 4492"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 18651.10276232859,
            "unit": "iter/sec",
            "range": "stddev: 0.0009418190797074387",
            "extra": "mean: 53.61613266212844 usec\nrounds: 4350"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 18055.068382049227,
            "unit": "iter/sec",
            "range": "stddev: 0.00007750467708113758",
            "extra": "mean: 55.38610980804833 usec\nrounds: 611"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 12936.585364775285,
            "unit": "iter/sec",
            "range": "stddev: 0.0012653365323753764",
            "extra": "mean: 77.30015083600622 usec\nrounds: 2725"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 14604.183231752602,
            "unit": "iter/sec",
            "range": "stddev: 0.00014784789217400955",
            "extra": "mean: 68.4735314622585 usec\nrounds: 3507"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "663bf67cf3a3493501ae6338421bfad97dc11ee6",
          "message": "Merge pull request #56 from amsdal/fix/dependencies\n\nFix dependencies",
          "timestamp": "2024-08-05T14:59:09+03:00",
          "tree_id": "36944311e3069bcbb2719ff549f4928080042170",
          "url": "https://github.com/amsdal/amsdal-glue/commit/663bf67cf3a3493501ae6338421bfad97dc11ee6"
        },
        "date": 1722859179087,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 8856.344783356086,
            "unit": "iter/sec",
            "range": "stddev: 0.00009348905079660019",
            "extra": "mean: 112.913399880199 usec\nrounds: 5"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 962.1175467043563,
            "unit": "iter/sec",
            "range": "stddev: 0.0004910469543516839",
            "extra": "mean: 1.0393740384690067 msec\nrounds: 754"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 137.60445194752674,
            "unit": "iter/sec",
            "range": "stddev: 0.0021443199228069086",
            "extra": "mean: 7.267206735297591 msec\nrounds: 170"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 13.588668490864642,
            "unit": "iter/sec",
            "range": "stddev: 0.013587485418514943",
            "extra": "mean: 73.59072750006946 msec\nrounds: 14"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 8422.837204208456,
            "unit": "iter/sec",
            "range": "stddev: 0.00045702505012845283",
            "extra": "mean: 118.72484006937138 usec\nrounds: 3189"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 8981.649268785073,
            "unit": "iter/sec",
            "range": "stddev: 0.0011565136362662034",
            "extra": "mean: 111.3381262253706 usec\nrounds: 3874"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 19120.225319734676,
            "unit": "iter/sec",
            "range": "stddev: 0.00006742371580296056",
            "extra": "mean: 52.30063889298751 usec\nrounds: 3589"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 15790.568299944362,
            "unit": "iter/sec",
            "range": "stddev: 0.0007333830941612978",
            "extra": "mean: 63.328943012362856 usec\nrounds: 10002"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 10668.671327218994,
            "unit": "iter/sec",
            "range": "stddev: 0.0007676480495714512",
            "extra": "mean: 93.73238422376916 usec\nrounds: 6543"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 19087.036919080183,
            "unit": "iter/sec",
            "range": "stddev: 0.0001141722006833758",
            "extra": "mean: 52.391578862634205 usec\nrounds: 3538"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 11066.953074743958,
            "unit": "iter/sec",
            "range": "stddev: 0.0007361890238479959",
            "extra": "mean: 90.35910726703209 usec\nrounds: 6992"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 7879.618286161504,
            "unit": "iter/sec",
            "range": "stddev: 0.0008063222210754015",
            "extra": "mean: 126.90970091231948 usec\nrounds: 5256"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 9968.695197232384,
            "unit": "iter/sec",
            "range": "stddev: 0.0005088781654827072",
            "extra": "mean: 100.31403109582794 usec\nrounds: 7268"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 15565.071795245316,
            "unit": "iter/sec",
            "range": "stddev: 0.0005763516728231208",
            "extra": "mean: 64.24641101273117 usec\nrounds: 9316"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 10378.669025139608,
            "unit": "iter/sec",
            "range": "stddev: 0.0009122519354425193",
            "extra": "mean: 96.35146834124508 usec\nrounds: 4501"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 10717.178280737535,
            "unit": "iter/sec",
            "range": "stddev: 0.00010752428809965803",
            "extra": "mean: 93.3081426663719 usec\nrounds: 2222"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 23110.414645628312,
            "unit": "iter/sec",
            "range": "stddev: 0.000820990525075868",
            "extra": "mean: 43.270534749542676 usec\nrounds: 4763"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 27306.299873117965,
            "unit": "iter/sec",
            "range": "stddev: 0.0002079873092873096",
            "extra": "mean: 36.62158566508906 usec\nrounds: 2720"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 11552.860432183554,
            "unit": "iter/sec",
            "range": "stddev: 0.0017429330914947713",
            "extra": "mean: 86.55864977077321 usec\nrounds: 1125"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 38333.98644139083,
            "unit": "iter/sec",
            "range": "stddev: 0.00007805128182307904",
            "extra": "mean: 26.086512070141957 usec\nrounds: 4474"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 29252.809412682283,
            "unit": "iter/sec",
            "range": "stddev: 0.0006094440159212587",
            "extra": "mean: 34.18475080094219 usec\nrounds: 4025"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 24290.751800296865,
            "unit": "iter/sec",
            "range": "stddev: 0.0006946425691246746",
            "extra": "mean: 41.1679312448361 usec\nrounds: 4523"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 22254.979044898642,
            "unit": "iter/sec",
            "range": "stddev: 0.00002704667535158535",
            "extra": "mean: 44.93376506814654 usec\nrounds: 3052"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 16260.863126016757,
            "unit": "iter/sec",
            "range": "stddev: 0.0007827482784901873",
            "extra": "mean: 61.497350555767134 usec\nrounds: 3523"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 21257.740110577262,
            "unit": "iter/sec",
            "range": "stddev: 0.000037752564826716235",
            "extra": "mean: 47.04168904118024 usec\nrounds: 3978"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "663bf67cf3a3493501ae6338421bfad97dc11ee6",
          "message": "Merge pull request #56 from amsdal/fix/dependencies\n\nFix dependencies",
          "timestamp": "2024-08-05T14:59:09+03:00",
          "tree_id": "36944311e3069bcbb2719ff549f4928080042170",
          "url": "https://github.com/amsdal/amsdal-glue/commit/663bf67cf3a3493501ae6338421bfad97dc11ee6"
        },
        "date": 1722868457067,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 40024.85758247588,
            "unit": "iter/sec",
            "range": "stddev: 0.00000920532500168212",
            "extra": "mean: 24.98447365963473 usec\nrounds: 19"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2326.436144154428,
            "unit": "iter/sec",
            "range": "stddev: 0.0001470481825260836",
            "extra": "mean: 429.8420150119626 usec\nrounds: 1932"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 291.34856027428634,
            "unit": "iter/sec",
            "range": "stddev: 0.00013793626185681262",
            "extra": "mean: 3.432314884475704 msec\nrounds: 277"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 29.14573321279987,
            "unit": "iter/sec",
            "range": "stddev: 0.0004663688490120993",
            "extra": "mean: 34.3103394482741 msec\nrounds: 29"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14070.779967302216,
            "unit": "iter/sec",
            "range": "stddev: 0.00033087208207893605",
            "extra": "mean: 71.06926569271977 usec\nrounds: 5002"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20872.771754993348,
            "unit": "iter/sec",
            "range": "stddev: 0.0005096663042607896",
            "extra": "mean: 47.909305565072934 usec\nrounds: 5714"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 35235.56428052978,
            "unit": "iter/sec",
            "range": "stddev: 0.0003973257192788941",
            "extra": "mean: 28.38041678681368 usec\nrounds: 5528"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39369.77940070521,
            "unit": "iter/sec",
            "range": "stddev: 0.0002765767420533634",
            "extra": "mean: 25.40019312330939 usec\nrounds: 10615"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21447.950296519302,
            "unit": "iter/sec",
            "range": "stddev: 0.00033538253441162016",
            "extra": "mean: 46.624501930251384 usec\nrounds: 9848"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36467.85949268325,
            "unit": "iter/sec",
            "range": "stddev: 0.0003450588606235144",
            "extra": "mean: 27.42140651826948 usec\nrounds: 9542"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23606.95272241237,
            "unit": "iter/sec",
            "range": "stddev: 0.0003352843683627917",
            "extra": "mean: 42.3604016900751 usec\nrounds: 9826"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 17545.54961475477,
            "unit": "iter/sec",
            "range": "stddev: 0.0003669772658669031",
            "extra": "mean: 56.99450983051902 usec\nrounds: 8699"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20803.154802722755,
            "unit": "iter/sec",
            "range": "stddev: 0.0003195751180890634",
            "extra": "mean: 48.0696322016081 usec\nrounds: 9391"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32220.318123687004,
            "unit": "iter/sec",
            "range": "stddev: 0.0003118920945890012",
            "extra": "mean: 31.036316778785704 usec\nrounds: 11033"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20245.05275889894,
            "unit": "iter/sec",
            "range": "stddev: 0.0003836774841847903",
            "extra": "mean: 49.394783600178016 usec\nrounds: 10000"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20946.552885831432,
            "unit": "iter/sec",
            "range": "stddev: 0.0004776478595649237",
            "extra": "mean: 47.74055213048516 usec\nrounds: 5160"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 54625.21759224672,
            "unit": "iter/sec",
            "range": "stddev: 0.0003827917205941667",
            "extra": "mean: 18.306563233570273 usec\nrounds: 8508"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 64977.83177560553,
            "unit": "iter/sec",
            "range": "stddev: 0.0003060298209124033",
            "extra": "mean: 15.389864091701309 usec\nrounds: 8962"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 58224.01032447901,
            "unit": "iter/sec",
            "range": "stddev: 0.00034845742186845644",
            "extra": "mean: 17.175045044596867 usec\nrounds: 8103"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 61884.321596623035,
            "unit": "iter/sec",
            "range": "stddev: 0.00030586153265851874",
            "extra": "mean: 16.159181747490774 usec\nrounds: 7901"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 57882.05880507956,
            "unit": "iter/sec",
            "range": "stddev: 0.00028431908762723126",
            "extra": "mean: 17.276510556881625 usec\nrounds: 7010"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 57476.17175966343,
            "unit": "iter/sec",
            "range": "stddev: 0.00027731492504104536",
            "extra": "mean: 17.39851436490063 usec\nrounds: 7415"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35519.99555146268,
            "unit": "iter/sec",
            "range": "stddev: 0.00034536655485204815",
            "extra": "mean: 28.15315667906442 usec\nrounds: 5323"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34142.925128135204,
            "unit": "iter/sec",
            "range": "stddev: 0.0003201052356560613",
            "extra": "mean: 29.2886446093032 usec\nrounds: 5546"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36016.21207816669,
            "unit": "iter/sec",
            "range": "stddev: 0.00032611080715446995",
            "extra": "mean: 27.765274089059684 usec\nrounds: 6279"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6406b4ba318d6c5798798fe38eec6f1a9e0460db",
          "message": "Merge pull request #57 from amsdal/fixes/autocommit-true-for-pg\n\nFixes/autocommit true for pg",
          "timestamp": "2024-08-06T16:18:55+03:00",
          "tree_id": "4e8c82b5c0f5093fc1ca25f3a80e48a0431999e0",
          "url": "https://github.com/amsdal/amsdal-glue/commit/6406b4ba318d6c5798798fe38eec6f1a9e0460db"
        },
        "date": 1722950387549,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48837.18658500567,
            "unit": "iter/sec",
            "range": "stddev: 0.00000776915004509518",
            "extra": "mean: 20.476200000985045 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2486.732784632959,
            "unit": "iter/sec",
            "range": "stddev: 0.0001482034327455714",
            "extra": "mean: 402.134079777132 usec\nrounds: 2156"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 320.79408134208575,
            "unit": "iter/sec",
            "range": "stddev: 0.00010589632970536238",
            "extra": "mean: 3.1172644950815918 msec\nrounds: 305"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 30.85237313865189,
            "unit": "iter/sec",
            "range": "stddev: 0.0006770140666400489",
            "extra": "mean: 32.41241753125301 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15179.868547681757,
            "unit": "iter/sec",
            "range": "stddev: 0.0003653648365941007",
            "extra": "mean: 65.87672329696942 usec\nrounds: 4962"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20684.453077578542,
            "unit": "iter/sec",
            "range": "stddev: 0.0006170879573173944",
            "extra": "mean: 48.3454890612494 usec\nrounds: 6445"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 46802.87490839253,
            "unit": "iter/sec",
            "range": "stddev: 0.000009758849929263171",
            "extra": "mean: 21.36620884843729 usec\nrounds: 4046"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39635.29175692746,
            "unit": "iter/sec",
            "range": "stddev: 0.00045380333673201913",
            "extra": "mean: 25.23004008984543 usec\nrounds: 12447"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21120.255463335372,
            "unit": "iter/sec",
            "range": "stddev: 0.0005494343702001869",
            "extra": "mean: 47.34791213752095 usec\nrounds: 5133"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 41857.744956892566,
            "unit": "iter/sec",
            "range": "stddev: 0.0002962928178768948",
            "extra": "mean: 23.890441327640932 usec\nrounds: 14189"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23772.03219060083,
            "unit": "iter/sec",
            "range": "stddev: 0.00050538475393777",
            "extra": "mean: 42.06623951970702 usec\nrounds: 9160"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19708.542197022118,
            "unit": "iter/sec",
            "range": "stddev: 0.0003793811928557833",
            "extra": "mean: 50.739419993788076 usec\nrounds: 9593"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 21421.2900306105,
            "unit": "iter/sec",
            "range": "stddev: 0.0004257412490567831",
            "extra": "mean: 46.68252932344525 usec\nrounds: 9293"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34115.32105309681,
            "unit": "iter/sec",
            "range": "stddev: 0.0004004832731779844",
            "extra": "mean: 29.31234322677509 usec\nrounds: 13443"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21582.670293038904,
            "unit": "iter/sec",
            "range": "stddev: 0.000520922081283672",
            "extra": "mean: 46.333469696867475 usec\nrounds: 8514"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20724.64799272517,
            "unit": "iter/sec",
            "range": "stddev: 0.0005670517922056581",
            "extra": "mean: 48.251724244051 usec\nrounds: 5193"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 87155.9958947414,
            "unit": "iter/sec",
            "range": "stddev: 0.000008250525613196016",
            "extra": "mean: 11.473679919941521 usec\nrounds: 4477"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 51730.16108983821,
            "unit": "iter/sec",
            "range": "stddev: 0.0005431694959345216",
            "extra": "mean: 19.331082272551402 usec\nrounds: 8800"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 56779.64113197459,
            "unit": "iter/sec",
            "range": "stddev: 0.00045649695373691803",
            "extra": "mean: 17.611946466439804 usec\nrounds: 7584"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 62655.62681507259,
            "unit": "iter/sec",
            "range": "stddev: 0.0003776304248661128",
            "extra": "mean: 15.960258492848366 usec\nrounds: 8066"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 55867.88948383101,
            "unit": "iter/sec",
            "range": "stddev: 0.00041999432422828564",
            "extra": "mean: 17.899369552691173 usec\nrounds: 7298"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 56472.81877226718,
            "unit": "iter/sec",
            "range": "stddev: 0.00037152820039961323",
            "extra": "mean: 17.707633897868806 usec\nrounds: 6968"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37179.09598286853,
            "unit": "iter/sec",
            "range": "stddev: 0.0004342008771506511",
            "extra": "mean: 26.89683472833181 usec\nrounds: 5736"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36253.636239673,
            "unit": "iter/sec",
            "range": "stddev: 0.0003908489426049244",
            "extra": "mean: 27.583440000031842 usec\nrounds: 5950"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38423.34134538703,
            "unit": "iter/sec",
            "range": "stddev: 0.0003704749390690752",
            "extra": "mean: 26.02584691974105 usec\nrounds: 6428"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a276bff4b144333523f6ea01ae74f4d7cb88e12e",
          "message": "Merge pull request #58 from amsdal/release/06-08-2024\n\nRelease/06 08 2024",
          "timestamp": "2024-08-06T16:38:54+03:00",
          "tree_id": "0ce73eab7889589f7b007e83aa3d4b8ca4f78692",
          "url": "https://github.com/amsdal/amsdal-glue/commit/a276bff4b144333523f6ea01ae74f4d7cb88e12e"
        },
        "date": 1722951557524,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49574.0351117635,
            "unit": "iter/sec",
            "range": "stddev: 0.0000079753530264901",
            "extra": "mean: 20.17184999658639 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2782.0191005422216,
            "unit": "iter/sec",
            "range": "stddev: 0.0001061796489583877",
            "extra": "mean: 359.451162576525 usec\nrounds: 2079"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 317.7190681468114,
            "unit": "iter/sec",
            "range": "stddev: 0.0003877676646684418",
            "extra": "mean: 3.1474346372497877 msec\nrounds: 306"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.224110463758947,
            "unit": "iter/sec",
            "range": "stddev: 0.0004825984917343119",
            "extra": "mean: 32.02653286666646 msec\nrounds: 30"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15309.214420397411,
            "unit": "iter/sec",
            "range": "stddev: 0.0003559295216542873",
            "extra": "mean: 65.32013809066768 usec\nrounds: 4946"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21589.33037459657,
            "unit": "iter/sec",
            "range": "stddev: 0.0005797272610908785",
            "extra": "mean: 46.31917630834284 usec\nrounds: 5411"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 32328.015597684054,
            "unit": "iter/sec",
            "range": "stddev: 0.0005887394627377382",
            "extra": "mean: 30.93292246715072 usec\nrounds: 3908"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 43790.482577910814,
            "unit": "iter/sec",
            "range": "stddev: 0.00025916449409822874",
            "extra": "mean: 22.83601232804018 usec\nrounds: 9410"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22735.302538904998,
            "unit": "iter/sec",
            "range": "stddev: 0.00037808683706923757",
            "extra": "mean: 43.98445977522334 usec\nrounds: 7893"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38644.233685062885,
            "unit": "iter/sec",
            "range": "stddev: 0.00039108510541482184",
            "extra": "mean: 25.877081899194938 usec\nrounds: 14591"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24366.549004736844,
            "unit": "iter/sec",
            "range": "stddev: 0.0005120716927954575",
            "extra": "mean: 41.03986985623612 usec\nrounds: 8967"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18858.04380330044,
            "unit": "iter/sec",
            "range": "stddev: 0.000394174354933064",
            "extra": "mean: 53.02776949881647 usec\nrounds: 9154"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22134.418791499535,
            "unit": "iter/sec",
            "range": "stddev: 0.00042657550307584856",
            "extra": "mean: 45.17850725694402 usec\nrounds: 8956"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33946.90244637791,
            "unit": "iter/sec",
            "range": "stddev: 0.0003694414055358491",
            "extra": "mean: 29.457768689782135 usec\nrounds: 12667"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24637.265984737332,
            "unit": "iter/sec",
            "range": "stddev: 0.000009455699093876728",
            "extra": "mean: 40.58891926642733 usec\nrounds: 2019"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20103.010642053883,
            "unit": "iter/sec",
            "range": "stddev: 0.0006867142002180609",
            "extra": "mean: 49.743792997257856 usec\nrounds: 5198"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 59623.7409433791,
            "unit": "iter/sec",
            "range": "stddev: 0.0004354506871943738",
            "extra": "mean: 16.77184262808395 usec\nrounds: 7371"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 86684.5114582146,
            "unit": "iter/sec",
            "range": "stddev: 0.000007869388443407514",
            "extra": "mean: 11.536086241681593 usec\nrounds: 1948"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 58439.714276356644,
            "unit": "iter/sec",
            "range": "stddev: 0.0003871381962113254",
            "extra": "mean: 17.11165108150737 usec\nrounds: 6844"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 54825.09729876546,
            "unit": "iter/sec",
            "range": "stddev: 0.00039320871468375665",
            "extra": "mean: 18.239821710676978 usec\nrounds: 8116"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 54383.51992394303,
            "unit": "iter/sec",
            "range": "stddev: 0.0004351460723659699",
            "extra": "mean: 18.387923426040274 usec\nrounds: 7705"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 55086.693967920066,
            "unit": "iter/sec",
            "range": "stddev: 0.0004168423695744068",
            "extra": "mean: 18.153204121894728 usec\nrounds: 7231"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37397.84886019032,
            "unit": "iter/sec",
            "range": "stddev: 0.00043147023260562843",
            "extra": "mean: 26.739505893465736 usec\nrounds: 5938"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35659.184529447775,
            "unit": "iter/sec",
            "range": "stddev: 0.0004165992646913186",
            "extra": "mean: 28.04326608125848 usec\nrounds: 6250"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37416.17710030748,
            "unit": "iter/sec",
            "range": "stddev: 0.0004029934826186839",
            "extra": "mean: 26.726407599556236 usec\nrounds: 6342"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cb53aca768ccf249ef6a46275de91cf72a68a6f5",
          "message": "Merge pull request #60 from amsdal/feature/jupiter-notebook\n\nJupiter Notebook: AMSDAL Glue: Multiple Postgres Connections Example",
          "timestamp": "2024-08-07T18:05:47+03:00",
          "tree_id": "e80fba4b15da3d4294d93d2539bda776453a2233",
          "url": "https://github.com/amsdal/amsdal-glue/commit/cb53aca768ccf249ef6a46275de91cf72a68a6f5"
        },
        "date": 1723043194467,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 50101.398593315935,
            "unit": "iter/sec",
            "range": "stddev: 0.000007528611027556666",
            "extra": "mean: 19.959522649601457 usec\nrounds: 21"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2705.34969001094,
            "unit": "iter/sec",
            "range": "stddev: 0.000118058684564475",
            "extra": "mean: 369.6379819926186 usec\nrounds: 2171"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 314.4726082512406,
            "unit": "iter/sec",
            "range": "stddev: 0.0005561168434879431",
            "extra": "mean: 3.1799271979869013 msec\nrounds: 307"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.77735488630181,
            "unit": "iter/sec",
            "range": "stddev: 0.0006339667697928666",
            "extra": "mean: 31.468950250200578 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15587.01688592389,
            "unit": "iter/sec",
            "range": "stddev: 0.00037903939679344545",
            "extra": "mean: 64.15595795646225 usec\nrounds: 4530"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 23132.72236261341,
            "unit": "iter/sec",
            "range": "stddev: 0.0005147604392541364",
            "extra": "mean: 43.22880741508304 usec\nrounds: 6278"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 37974.186509622225,
            "unit": "iter/sec",
            "range": "stddev: 0.0004637330748884127",
            "extra": "mean: 26.333678003783216 usec\nrounds: 6367"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 43888.01114312847,
            "unit": "iter/sec",
            "range": "stddev: 0.0002807069211301352",
            "extra": "mean: 22.785265815276517 usec\nrounds: 12501"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23017.88771760498,
            "unit": "iter/sec",
            "range": "stddev: 0.00043087284358015577",
            "extra": "mean: 43.444472936374645 usec\nrounds: 7935"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 40523.60068653592,
            "unit": "iter/sec",
            "range": "stddev: 0.00034003742756157074",
            "extra": "mean: 24.676977935286306 usec\nrounds: 15711"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 25073.575225833425,
            "unit": "iter/sec",
            "range": "stddev: 0.0004884853565850931",
            "extra": "mean: 39.88262507413363 usec\nrounds: 9186"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19181.244564440556,
            "unit": "iter/sec",
            "range": "stddev: 0.0003774923063608765",
            "extra": "mean: 52.1342604563765 usec\nrounds: 8947"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23013.130019802153,
            "unit": "iter/sec",
            "range": "stddev: 0.000344624599028397",
            "extra": "mean: 43.453454577431586 usec\nrounds: 9650"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34631.73641332073,
            "unit": "iter/sec",
            "range": "stddev: 0.0003336067744797736",
            "extra": "mean: 28.8752486466535 usec\nrounds: 13092"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21966.257986777462,
            "unit": "iter/sec",
            "range": "stddev: 0.0004318544090871044",
            "extra": "mean: 45.52436744583205 usec\nrounds: 9298"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21458.66284546672,
            "unit": "iter/sec",
            "range": "stddev: 0.000557728642123761",
            "extra": "mean: 46.60122614355985 usec\nrounds: 5348"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 62294.211062497256,
            "unit": "iter/sec",
            "range": "stddev: 0.0004298805539548212",
            "extra": "mean: 16.052856002891513 usec\nrounds: 7949"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 68200.86991816848,
            "unit": "iter/sec",
            "range": "stddev: 0.00035932872117268343",
            "extra": "mean: 14.662569571324536 usec\nrounds: 8752"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 61930.762274377455,
            "unit": "iter/sec",
            "range": "stddev: 0.0003703800427905652",
            "extra": "mean: 16.14706429043469 usec\nrounds: 8193"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 56979.09867190999,
            "unit": "iter/sec",
            "range": "stddev: 0.00039716284457461565",
            "extra": "mean: 17.55029516626924 usec\nrounds: 8497"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 58116.85330416509,
            "unit": "iter/sec",
            "range": "stddev: 0.000412204734410727",
            "extra": "mean: 17.20671273729014 usec\nrounds: 8121"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 57414.13319644637,
            "unit": "iter/sec",
            "range": "stddev: 0.0003984205275484861",
            "extra": "mean: 17.417314245230035 usec\nrounds: 7676"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38361.486203740315,
            "unit": "iter/sec",
            "range": "stddev: 0.0004329013561738601",
            "extra": "mean: 26.06781172890268 usec\nrounds: 5966"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 33868.659217963956,
            "unit": "iter/sec",
            "range": "stddev: 0.0004882844496860432",
            "extra": "mean: 29.5258218981872 usec\nrounds: 4091"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 40434.45544440794,
            "unit": "iter/sec",
            "range": "stddev: 0.0003285995810128856",
            "extra": "mean: 24.731382901270145 usec\nrounds: 6979"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "25de1eab8ddce39ff96fdff9489e87897f77d4a7",
          "message": "Merge pull request #61 from amsdal/feature/jupiter-notebook\n\nJupiter Notebook: AMSDAL Glue: Multiple Postgres Connections Example …",
          "timestamp": "2024-08-07T18:10:47+03:00",
          "tree_id": "3cb35079b81b4345fb60a730130b7dee5def9f11",
          "url": "https://github.com/amsdal/amsdal-glue/commit/25de1eab8ddce39ff96fdff9489e87897f77d4a7"
        },
        "date": 1723043468966,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47162.357711706434,
            "unit": "iter/sec",
            "range": "stddev: 0.000008206732306229746",
            "extra": "mean: 21.203350479481742 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2930.141517435511,
            "unit": "iter/sec",
            "range": "stddev: 0.00006886844496202359",
            "extra": "mean: 341.28044466439627 usec\nrounds: 2211"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 317.15303334973953,
            "unit": "iter/sec",
            "range": "stddev: 0.0003877365253604823",
            "extra": "mean: 3.1530519807365454 msec\nrounds: 303"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.427642169598844,
            "unit": "iter/sec",
            "range": "stddev: 0.00042743752236340066",
            "extra": "mean: 31.81912262471087 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14655.209098285783,
            "unit": "iter/sec",
            "range": "stddev: 0.000469590937917061",
            "extra": "mean: 68.23512331304573 usec\nrounds: 5532"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21893.87535237274,
            "unit": "iter/sec",
            "range": "stddev: 0.0006332215738819447",
            "extra": "mean: 45.67487408717824 usec\nrounds: 6645"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 35844.4426395645,
            "unit": "iter/sec",
            "range": "stddev: 0.0005675990491696519",
            "extra": "mean: 27.898327505202065 usec\nrounds: 5947"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41071.1238770116,
            "unit": "iter/sec",
            "range": "stddev: 0.0003600720798463688",
            "extra": "mean: 24.348006716215565 usec\nrounds: 12113"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22842.46812289896,
            "unit": "iter/sec",
            "range": "stddev: 0.0004796663751395837",
            "extra": "mean: 43.778106403376206 usec\nrounds: 9592"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39397.65520387741,
            "unit": "iter/sec",
            "range": "stddev: 0.0003855466997991295",
            "extra": "mean: 25.382221221672676 usec\nrounds: 15185"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 28121.672117151465,
            "unit": "iter/sec",
            "range": "stddev: 0.000011263976861348297",
            "extra": "mean: 35.559763154698686 usec\nrounds: 5176"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 17503.579583342696,
            "unit": "iter/sec",
            "range": "stddev: 0.0006675223804005509",
            "extra": "mean: 57.131171097805115 usec\nrounds: 6863"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22208.979922992974,
            "unit": "iter/sec",
            "range": "stddev: 0.0004080077695558142",
            "extra": "mean: 45.026831645009466 usec\nrounds: 7455"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35293.35833490441,
            "unit": "iter/sec",
            "range": "stddev: 0.0003483769216365924",
            "extra": "mean: 28.33394290537153 usec\nrounds: 13761"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22329.85841551519,
            "unit": "iter/sec",
            "range": "stddev: 0.0004745189686744612",
            "extra": "mean: 44.78308735290421 usec\nrounds: 9077"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21352.13961045478,
            "unit": "iter/sec",
            "range": "stddev: 0.0005007296865853498",
            "extra": "mean: 46.83371400917423 usec\nrounds: 5479"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 58950.52860399102,
            "unit": "iter/sec",
            "range": "stddev: 0.00047734360902726826",
            "extra": "mean: 16.963376303504404 usec\nrounds: 7729"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 66098.7518669182,
            "unit": "iter/sec",
            "range": "stddev: 0.00034281754724534993",
            "extra": "mean: 15.12887871186098 usec\nrounds: 8047"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 53890.842436669554,
            "unit": "iter/sec",
            "range": "stddev: 0.00040282183420593635",
            "extra": "mean: 18.556028348882492 usec\nrounds: 8146"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63077.953174691385,
            "unit": "iter/sec",
            "range": "stddev: 0.0003671619410404139",
            "extra": "mean: 15.853399637596794 usec\nrounds: 8926"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 47794.05942623754,
            "unit": "iter/sec",
            "range": "stddev: 0.0005279855489568786",
            "extra": "mean: 20.92310241073662 usec\nrounds: 4372"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 75360.77468261348,
            "unit": "iter/sec",
            "range": "stddev: 0.000007730411516691463",
            "extra": "mean: 13.269502658532389 usec\nrounds: 4745"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36145.771683306775,
            "unit": "iter/sec",
            "range": "stddev: 0.0004736439348240771",
            "extra": "mean: 27.66575323834712 usec\nrounds: 4730"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38402.989801064985,
            "unit": "iter/sec",
            "range": "stddev: 0.0003272194663039919",
            "extra": "mean: 26.03963923590835 usec\nrounds: 6538"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 35077.22048729405,
            "unit": "iter/sec",
            "range": "stddev: 0.00047802695071566884",
            "extra": "mean: 28.50853021157215 usec\nrounds: 4005"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "be3a7e85e94a6ce30698920c51bcfe14e3076a56",
          "message": "Merge pull request #62 from amsdal/feature/jupiter-notebook\n\nJupiter Notebook: AMSDAL Glue: Multiple Postgres Connections Example …",
          "timestamp": "2024-08-08T11:37:28+03:00",
          "tree_id": "2028db4edbea9284396c2107205e5d7061e3d79e",
          "url": "https://github.com/amsdal/amsdal-glue/commit/be3a7e85e94a6ce30698920c51bcfe14e3076a56"
        },
        "date": 1723106272718,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49628.0480451116,
            "unit": "iter/sec",
            "range": "stddev: 0.000008093267315754934",
            "extra": "mean: 20.149895863141865 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2780.41952168117,
            "unit": "iter/sec",
            "range": "stddev: 0.00008014656313473175",
            "extra": "mean: 359.6579552841558 usec\nrounds: 1959"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 310.7680799028081,
            "unit": "iter/sec",
            "range": "stddev: 0.00029636348286478647",
            "extra": "mean: 3.2178336987271905 msec\nrounds: 292"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 30.228473447598766,
            "unit": "iter/sec",
            "range": "stddev: 0.0006100569700041971",
            "extra": "mean: 33.08139267216076 msec\nrounds: 31"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14337.941600135051,
            "unit": "iter/sec",
            "range": "stddev: 0.0004871938513666955",
            "extra": "mean: 69.74501834981535 usec\nrounds: 5520"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22315.887079452557,
            "unit": "iter/sec",
            "range": "stddev: 0.0006665624894229911",
            "extra": "mean: 44.81112475787503 usec\nrounds: 5451"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 38025.38218225527,
            "unit": "iter/sec",
            "range": "stddev: 0.0004355502747009529",
            "extra": "mean: 26.29822351835966 usec\nrounds: 5902"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 42696.00691299394,
            "unit": "iter/sec",
            "range": "stddev: 0.00028209118747857395",
            "extra": "mean: 23.421393996815752 usec\nrounds: 11878"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22520.976493465932,
            "unit": "iter/sec",
            "range": "stddev: 0.00042560668578309934",
            "extra": "mean: 44.40304798906622 usec\nrounds: 7685"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39147.1951067385,
            "unit": "iter/sec",
            "range": "stddev: 0.00036546111919134514",
            "extra": "mean: 25.54461430182689 usec\nrounds: 14463"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24613.368682764238,
            "unit": "iter/sec",
            "range": "stddev: 0.00047695916937803086",
            "extra": "mean: 40.62832734879807 usec\nrounds: 9309"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18697.617019349604,
            "unit": "iter/sec",
            "range": "stddev: 0.00039754729971570694",
            "extra": "mean: 53.48275124927042 usec\nrounds: 8588"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22377.19065829147,
            "unit": "iter/sec",
            "range": "stddev: 0.00040734108277412705",
            "extra": "mean: 44.688362148331954 usec\nrounds: 9622"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34258.00139543851,
            "unit": "iter/sec",
            "range": "stddev: 0.0003615348959875668",
            "extra": "mean: 29.190260939540718 usec\nrounds: 13181"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19998.868031182883,
            "unit": "iter/sec",
            "range": "stddev: 0.0006320440214456544",
            "extra": "mean: 50.00283008222103 usec\nrounds: 4809"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 23330.805503127882,
            "unit": "iter/sec",
            "range": "stddev: 0.0003833375355626898",
            "extra": "mean: 42.861786313633 usec\nrounds: 4482"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 64067.89398947236,
            "unit": "iter/sec",
            "range": "stddev: 0.0003703010755173998",
            "extra": "mean: 15.608441884547041 usec\nrounds: 7653"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 60702.29541600549,
            "unit": "iter/sec",
            "range": "stddev: 0.0003657163257035082",
            "extra": "mean: 16.473841609230615 usec\nrounds: 8942"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 60242.0585788339,
            "unit": "iter/sec",
            "range": "stddev: 0.00039141011656170036",
            "extra": "mean: 16.599698343498357 usec\nrounds: 8361"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63081.0131063789,
            "unit": "iter/sec",
            "range": "stddev: 0.0003619603753559973",
            "extra": "mean: 15.852630621413999 usec\nrounds: 8720"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 50037.49982892159,
            "unit": "iter/sec",
            "range": "stddev: 0.00044308011852960046",
            "extra": "mean: 19.985011309897654 usec\nrounds: 7609"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 55456.47621499268,
            "unit": "iter/sec",
            "range": "stddev: 0.00043573255229686686",
            "extra": "mean: 18.032159059714104 usec\nrounds: 7742"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36713.50730970719,
            "unit": "iter/sec",
            "range": "stddev: 0.00048522916444195896",
            "extra": "mean: 27.237931575542945 usec\nrounds: 5799"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36117.80681066331,
            "unit": "iter/sec",
            "range": "stddev: 0.000408708877558221",
            "extra": "mean: 27.687173953894764 usec\nrounds: 6240"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37428.19742330211,
            "unit": "iter/sec",
            "range": "stddev: 0.0004300528444762283",
            "extra": "mean: 26.717824229959263 usec\nrounds: 6258"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "83cdaba6c3044c7557a1fd7a48167101ea67c302",
          "message": "Merge pull request #59 from amsdal/release-in-a-separate-branch\n\nadded script for release",
          "timestamp": "2024-08-09T13:04:41+03:00",
          "tree_id": "2351f3f15becf7c622388deb9195438ba7121478",
          "url": "https://github.com/amsdal/amsdal-glue/commit/83cdaba6c3044c7557a1fd7a48167101ea67c302"
        },
        "date": 1723197930383,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 45767.70966402979,
            "unit": "iter/sec",
            "range": "stddev: 0.000009456090389634605",
            "extra": "mean: 21.849465645992986 usec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2978.3717509511393,
            "unit": "iter/sec",
            "range": "stddev: 0.0000625867266005014",
            "extra": "mean: 335.75392315638607 usec\nrounds: 1918"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 321.12262337663304,
            "unit": "iter/sec",
            "range": "stddev: 0.0004012219376334224",
            "extra": "mean: 3.1140752074236024 msec\nrounds: 314"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.744208346150263,
            "unit": "iter/sec",
            "range": "stddev: 0.0005410538958489266",
            "extra": "mean: 31.5018093724575 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14881.011173176024,
            "unit": "iter/sec",
            "range": "stddev: 0.0004121147510839343",
            "extra": "mean: 67.19973450477372 usec\nrounds: 4257"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22192.33384596575,
            "unit": "iter/sec",
            "range": "stddev: 0.000528769890119094",
            "extra": "mean: 45.060605474885 usec\nrounds: 6275"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 36775.77329431573,
            "unit": "iter/sec",
            "range": "stddev: 0.0004846005340246243",
            "extra": "mean: 27.191814350089153 usec\nrounds: 6249"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41279.4130808731,
            "unit": "iter/sec",
            "range": "stddev: 0.00031851148475146916",
            "extra": "mean: 24.225150634793113 usec\nrounds: 10976"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21529.909106707997,
            "unit": "iter/sec",
            "range": "stddev: 0.000507218187196915",
            "extra": "mean: 46.44701447849743 usec\nrounds: 5451"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39655.17904150515,
            "unit": "iter/sec",
            "range": "stddev: 0.0003678739526703683",
            "extra": "mean: 25.217387089674933 usec\nrounds: 6222"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 25533.316889307804,
            "unit": "iter/sec",
            "range": "stddev: 0.00037352656763253484",
            "extra": "mean: 39.16451608442438 usec\nrounds: 8375"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18556.331144584103,
            "unit": "iter/sec",
            "range": "stddev: 0.00047578431101822835",
            "extra": "mean: 53.88996306480888 usec\nrounds: 4815"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22795.858283132573,
            "unit": "iter/sec",
            "range": "stddev: 0.00031186033517277355",
            "extra": "mean: 43.867617861966345 usec\nrounds: 8828"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33907.723230948075,
            "unit": "iter/sec",
            "range": "stddev: 0.0003475685555695656",
            "extra": "mean: 29.49180613481254 usec\nrounds: 13145"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20987.27090913961,
            "unit": "iter/sec",
            "range": "stddev: 0.0005060290992160988",
            "extra": "mean: 47.64792927719423 usec\nrounds: 8537"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22889.255266816228,
            "unit": "iter/sec",
            "range": "stddev: 0.0004695488220252083",
            "extra": "mean: 43.688621073213916 usec\nrounds: 5533"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 61555.3749371968,
            "unit": "iter/sec",
            "range": "stddev: 0.00040376293884886367",
            "extra": "mean: 16.24553503281024 usec\nrounds: 7898"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 58471.46620335864,
            "unit": "iter/sec",
            "range": "stddev: 0.0003756700611841716",
            "extra": "mean: 17.102358892833088 usec\nrounds: 8717"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 57845.4701024809,
            "unit": "iter/sec",
            "range": "stddev: 0.00040782895234679355",
            "extra": "mean: 17.28743838071275 usec\nrounds: 8289"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 62729.128145250266,
            "unit": "iter/sec",
            "range": "stddev: 0.0003575729066573869",
            "extra": "mean: 15.94155744815207 usec\nrounds: 8221"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 54431.24406945211,
            "unit": "iter/sec",
            "range": "stddev: 0.00040478234003297944",
            "extra": "mean: 18.371801289789367 usec\nrounds: 5923"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 57560.51314178095,
            "unit": "iter/sec",
            "range": "stddev: 0.0003456598170090206",
            "extra": "mean: 17.37302093775357 usec\nrounds: 7470"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38009.54381943562,
            "unit": "iter/sec",
            "range": "stddev: 0.00039337267467316707",
            "extra": "mean: 26.309181839974226 usec\nrounds: 6003"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37045.587205942866,
            "unit": "iter/sec",
            "range": "stddev: 0.00036093067128560287",
            "extra": "mean: 26.993768365468902 usec\nrounds: 6246"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34635.25215362197,
            "unit": "iter/sec",
            "range": "stddev: 0.00046725056149698893",
            "extra": "mean: 28.872317590314566 usec\nrounds: 3950"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2117e36e2739809c609214d01a4457a783485a3",
          "message": "Merge pull request #63 from amsdal/fix-tag-push\n\nfix tag push",
          "timestamp": "2024-08-09T13:43:28+03:00",
          "tree_id": "682cc92007f273c858ba026084a49a843712b90c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b2117e36e2739809c609214d01a4457a783485a3"
        },
        "date": 1723200229360,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 25296.98051725296,
            "unit": "iter/sec",
            "range": "stddev: 0.000014453649630688707",
            "extra": "mean: 39.53040954109063 usec\nrounds: 17"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2800.603027950472,
            "unit": "iter/sec",
            "range": "stddev: 0.0001022165849933757",
            "extra": "mean: 357.0659568742295 usec\nrounds: 1094"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 311.0065335824809,
            "unit": "iter/sec",
            "range": "stddev: 0.000595984691793496",
            "extra": "mean: 3.2153665342043163 msec\nrounds: 298"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 30.977974628803445,
            "unit": "iter/sec",
            "range": "stddev: 0.0011362095565733525",
            "extra": "mean: 32.28100003252621 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14436.369967705352,
            "unit": "iter/sec",
            "range": "stddev: 0.0005377565440428116",
            "extra": "mean: 69.2694910311272 usec\nrounds: 5529"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22581.89183543264,
            "unit": "iter/sec",
            "range": "stddev: 0.0006690632531121815",
            "extra": "mean: 44.283269412836646 usec\nrounds: 5567"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 37903.74534497977,
            "unit": "iter/sec",
            "range": "stddev: 0.00044421308575771993",
            "extra": "mean: 26.38261709755938 usec\nrounds: 6009"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 42588.21231992161,
            "unit": "iter/sec",
            "range": "stddev: 0.00030245733983630846",
            "extra": "mean: 23.480675650060736 usec\nrounds: 11613"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22216.05791458231,
            "unit": "iter/sec",
            "range": "stddev: 0.00044988078943059495",
            "extra": "mean: 45.0124861865621 usec\nrounds: 6921"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38922.8811527068,
            "unit": "iter/sec",
            "range": "stddev: 0.00038230765695451224",
            "extra": "mean: 25.691828826254742 usec\nrounds: 14971"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23871.526016186017,
            "unit": "iter/sec",
            "range": "stddev: 0.0005642668666597238",
            "extra": "mean: 41.89091218223556 usec\nrounds: 8633"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19573.27736114608,
            "unit": "iter/sec",
            "range": "stddev: 0.0003712299421189999",
            "extra": "mean: 51.09006435401816 usec\nrounds: 8003"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 21822.30269457175,
            "unit": "iter/sec",
            "range": "stddev: 0.0004053635385830591",
            "extra": "mean: 45.82467826590764 usec\nrounds: 8912"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34499.36526118233,
            "unit": "iter/sec",
            "range": "stddev: 0.00038987051132387886",
            "extra": "mean: 28.98604053811885 usec\nrounds: 13766"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22103.537429183798,
            "unit": "iter/sec",
            "range": "stddev: 0.0004715190701252306",
            "extra": "mean: 45.24162719220126 usec\nrounds: 8981"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21226.577417622426,
            "unit": "iter/sec",
            "range": "stddev: 0.000547409291844277",
            "extra": "mean: 47.110750844353944 usec\nrounds: 5141"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 64318.38556517985,
            "unit": "iter/sec",
            "range": "stddev: 0.0004172320642551721",
            "extra": "mean: 15.547653928387335 usec\nrounds: 8720"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 66731.82228780998,
            "unit": "iter/sec",
            "range": "stddev: 0.0003655623956134597",
            "extra": "mean: 14.985354298988952 usec\nrounds: 8548"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 52483.88186474485,
            "unit": "iter/sec",
            "range": "stddev: 0.00044457053285516037",
            "extra": "mean: 19.053468693056658 usec\nrounds: 7958"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 64367.58853724601,
            "unit": "iter/sec",
            "range": "stddev: 0.0003837017183705102",
            "extra": "mean: 15.535769208152864 usec\nrounds: 9030"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 58092.18090476063,
            "unit": "iter/sec",
            "range": "stddev: 0.00040144949901665803",
            "extra": "mean: 17.21402062076913 usec\nrounds: 7631"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 56670.87330812358,
            "unit": "iter/sec",
            "range": "stddev: 0.0004103556989949863",
            "extra": "mean: 17.645748894020546 usec\nrounds: 6749"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38118.851055888146,
            "unit": "iter/sec",
            "range": "stddev: 0.00040868374552473284",
            "extra": "mean: 26.23373927335441 usec\nrounds: 5861"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37193.64370390599,
            "unit": "iter/sec",
            "range": "stddev: 0.0003964825542419573",
            "extra": "mean: 26.886314445577764 usec\nrounds: 6034"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 39231.53256947447,
            "unit": "iter/sec",
            "range": "stddev: 0.0003686093080680722",
            "extra": "mean: 25.489700108684683 usec\nrounds: 6825"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02ec8f33a519cbc2210266560577f28dbbe21484",
          "message": "Merge pull request #64 from amsdal/fix/ci-cd\n\nfix ci/cd",
          "timestamp": "2024-08-15T12:56:03+03:00",
          "tree_id": "c96cd04d70e901f7c1e1c6d7a59ab4c43f55caa1",
          "url": "https://github.com/amsdal/amsdal-glue/commit/02ec8f33a519cbc2210266560577f28dbbe21484"
        },
        "date": 1723715810735,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 22822.710659699285,
            "unit": "iter/sec",
            "range": "stddev: 0.000013328362063973624",
            "extra": "mean: 43.81600480813246 usec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2667.648893675763,
            "unit": "iter/sec",
            "range": "stddev: 0.00011572110701649346",
            "extra": "mean: 374.86192518465066 usec\nrounds: 1078"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 319.8533392787846,
            "unit": "iter/sec",
            "range": "stddev: 0.0001610523957830524",
            "extra": "mean: 3.126432890320394 msec\nrounds: 293"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.002769929103188,
            "unit": "iter/sec",
            "range": "stddev: 0.0005764027157547398",
            "extra": "mean: 32.255182433272566 msec\nrounds: 31"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15509.939817819824,
            "unit": "iter/sec",
            "range": "stddev: 0.00035378983986764285",
            "extra": "mean: 64.4747827358473 usec\nrounds: 5038"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21823.15485343286,
            "unit": "iter/sec",
            "range": "stddev: 0.0005805811940418048",
            "extra": "mean: 45.8228888864204 usec\nrounds: 5809"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 38184.41867676379,
            "unit": "iter/sec",
            "range": "stddev: 0.000444833812711712",
            "extra": "mean: 26.188692525742862 usec\nrounds: 6577"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 42625.89870990189,
            "unit": "iter/sec",
            "range": "stddev: 0.0002869704782997696",
            "extra": "mean: 23.45991592589466 usec\nrounds: 11902"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23404.54096282185,
            "unit": "iter/sec",
            "range": "stddev: 0.00039664190340489916",
            "extra": "mean: 42.726751256882224 usec\nrounds: 8729"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39762.282544394104,
            "unit": "iter/sec",
            "range": "stddev: 0.00034827850356887344",
            "extra": "mean: 25.14946165083738 usec\nrounds: 15429"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23232.32244257506,
            "unit": "iter/sec",
            "range": "stddev: 0.0005929565415641347",
            "extra": "mean: 43.043479724068455 usec\nrounds: 5432"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19942.221021416208,
            "unit": "iter/sec",
            "range": "stddev: 0.00030332929375529556",
            "extra": "mean: 50.14486595681028 usec\nrounds: 7869"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 21801.072115093823,
            "unit": "iter/sec",
            "range": "stddev: 0.00040785919709521493",
            "extra": "mean: 45.869303799406126 usec\nrounds: 9270"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35015.72783379561,
            "unit": "iter/sec",
            "range": "stddev: 0.00036727486399793055",
            "extra": "mean: 28.558595290281097 usec\nrounds: 14702"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21426.84288724374,
            "unit": "iter/sec",
            "range": "stddev: 0.0005308449264641757",
            "extra": "mean: 46.670431349237184 usec\nrounds: 7733"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21135.15838433788,
            "unit": "iter/sec",
            "range": "stddev: 0.000559148357249026",
            "extra": "mean: 47.3145259578961 usec\nrounds: 5152"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 61911.13492462097,
            "unit": "iter/sec",
            "range": "stddev: 0.00045808647655070094",
            "extra": "mean: 16.152183306242662 usec\nrounds: 8717"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 65249.49718507188,
            "unit": "iter/sec",
            "range": "stddev: 0.0003905965629805426",
            "extra": "mean: 15.32578859824203 usec\nrounds: 8345"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 58821.1180546925,
            "unit": "iter/sec",
            "range": "stddev: 0.0004083734153259441",
            "extra": "mean: 17.00069691076238 usec\nrounds: 7720"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63778.17996226738,
            "unit": "iter/sec",
            "range": "stddev: 0.0003347588529217874",
            "extra": "mean: 15.679343634321688 usec\nrounds: 7597"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 51343.101621389265,
            "unit": "iter/sec",
            "range": "stddev: 0.0004158522554485542",
            "extra": "mean: 19.47681321191171 usec\nrounds: 7963"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 56717.59206219684,
            "unit": "iter/sec",
            "range": "stddev: 0.0003966553994750654",
            "extra": "mean: 17.63121394334573 usec\nrounds: 8016"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36809.198370205806,
            "unit": "iter/sec",
            "range": "stddev: 0.00046016723377319035",
            "extra": "mean: 27.16712246603617 usec\nrounds: 5401"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36193.499939835594,
            "unit": "iter/sec",
            "range": "stddev: 0.0004067257757859753",
            "extra": "mean: 27.62927049504189 usec\nrounds: 6354"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37555.550941123314,
            "unit": "iter/sec",
            "range": "stddev: 0.0004319178657881488",
            "extra": "mean: 26.627222206584655 usec\nrounds: 6600"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b7ae561f1aa71620461e1a894df644939b8e368",
          "message": "Merge pull request #65 from amsdal/feature/api-server-template-example\n\nAPI Server example",
          "timestamp": "2024-08-15T20:13:37+03:00",
          "tree_id": "5f8c9c092f24064128db72962572c2c75a55c71f",
          "url": "https://github.com/amsdal/amsdal-glue/commit/7b7ae561f1aa71620461e1a894df644939b8e368"
        },
        "date": 1723742065901,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 46243.33939388284,
            "unit": "iter/sec",
            "range": "stddev: 0.00000988501199426779",
            "extra": "mean: 21.624735866983734 usec\nrounds: 15"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2693.9665897333357,
            "unit": "iter/sec",
            "range": "stddev: 0.00012054259489748777",
            "extra": "mean: 371.1998522219928 usec\nrounds: 1177"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 320.5496296008698,
            "unit": "iter/sec",
            "range": "stddev: 0.00023338948593449232",
            "extra": "mean: 3.119641726758952 msec\nrounds: 300"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.947412459021045,
            "unit": "iter/sec",
            "range": "stddev: 0.0004889115804351184",
            "extra": "mean: 31.301439554226818 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15630.778649526166,
            "unit": "iter/sec",
            "range": "stddev: 0.00035437091157633873",
            "extra": "mean: 63.97633940202422 usec\nrounds: 5395"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22556.73407701447,
            "unit": "iter/sec",
            "range": "stddev: 0.000549677428846479",
            "extra": "mean: 44.332659000445005 usec\nrounds: 5946"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 38228.07084978774,
            "unit": "iter/sec",
            "range": "stddev: 0.0004521405483794877",
            "extra": "mean: 26.158787973616835 usec\nrounds: 5668"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 43840.52191807471,
            "unit": "iter/sec",
            "range": "stddev: 0.00027560945017993387",
            "extra": "mean: 22.809947424182397 usec\nrounds: 12047"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22264.522447732295,
            "unit": "iter/sec",
            "range": "stddev: 0.0004254473370648138",
            "extra": "mean: 44.91450478435269 usec\nrounds: 9076"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 42704.621458720096,
            "unit": "iter/sec",
            "range": "stddev: 0.0003255647601665219",
            "extra": "mean: 23.41666934026421 usec\nrounds: 15953"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24284.730950724537,
            "unit": "iter/sec",
            "range": "stddev: 0.0004996233291300428",
            "extra": "mean: 41.17813790192166 usec\nrounds: 9734"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18598.437005211235,
            "unit": "iter/sec",
            "range": "stddev: 0.0005037014435862395",
            "extra": "mean: 53.767959088164375 usec\nrounds: 5109"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 25355.091471978947,
            "unit": "iter/sec",
            "range": "stddev: 0.000010531315340897838",
            "extra": "mean: 39.43981038700432 usec\nrounds: 4873"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35910.21173741994,
            "unit": "iter/sec",
            "range": "stddev: 0.0003323565770280791",
            "extra": "mean: 27.847232071816453 usec\nrounds: 14091"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22059.7064602959,
            "unit": "iter/sec",
            "range": "stddev: 0.0004200184366209026",
            "extra": "mean: 45.33151888488848 usec\nrounds: 9774"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21600.948374058393,
            "unit": "iter/sec",
            "range": "stddev: 0.0005510459754847472",
            "extra": "mean: 46.29426369079923 usec\nrounds: 5599"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 89551.70259178021,
            "unit": "iter/sec",
            "range": "stddev: 0.000007738896302935754",
            "extra": "mean: 11.166733529997543 usec\nrounds: 4563"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 54148.73632588205,
            "unit": "iter/sec",
            "range": "stddev: 0.0005213011737679757",
            "extra": "mean: 18.46765165454137 usec\nrounds: 8377"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 61010.49858712624,
            "unit": "iter/sec",
            "range": "stddev: 0.0003869826452951631",
            "extra": "mean: 16.390621666071894 usec\nrounds: 8290"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63321.53379769986,
            "unit": "iter/sec",
            "range": "stddev: 0.00037060090767842825",
            "extra": "mean: 15.792415944863368 usec\nrounds: 7484"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 60086.908486627966,
            "unit": "iter/sec",
            "range": "stddev: 0.00035256799954373747",
            "extra": "mean: 16.642560337790467 usec\nrounds: 7903"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 58729.15786082936,
            "unit": "iter/sec",
            "range": "stddev: 0.00037150836388285836",
            "extra": "mean: 17.027317203657216 usec\nrounds: 7855"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 39007.047265374036,
            "unit": "iter/sec",
            "range": "stddev: 0.0003770156434991841",
            "extra": "mean: 25.636393167541414 usec\nrounds: 6116"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38313.765940255194,
            "unit": "iter/sec",
            "range": "stddev: 0.0003556549215321758",
            "extra": "mean: 26.10027950683199 usec\nrounds: 6303"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38826.00627828257,
            "unit": "iter/sec",
            "range": "stddev: 0.00037449444826895083",
            "extra": "mean: 25.755932578606537 usec\nrounds: 6363"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02c47fcf0e99dcf5ff2b652e9a92903be8e2b085",
          "message": "Merge pull request #66 from amsdal/feature/cqrs\n\nPipelines, Process Parallel Executor, CQRS, Lakehouse",
          "timestamp": "2024-09-16T18:43:25+03:00",
          "tree_id": "51520fea954fa17d52ca84efc2b3ecbef9a92b52",
          "url": "https://github.com/amsdal/amsdal-glue/commit/02c47fcf0e99dcf5ff2b652e9a92903be8e2b085"
        },
        "date": 1726501427420,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 44368.5365015712,
            "unit": "iter/sec",
            "range": "stddev: 0.000009615861825838779",
            "extra": "mean: 22.5384941413289 usec\nrounds: 21"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2988.528259798299,
            "unit": "iter/sec",
            "range": "stddev: 0.00003566044141792411",
            "extra": "mean: 334.61286394778534 usec\nrounds: 2140"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 304.4808620306698,
            "unit": "iter/sec",
            "range": "stddev: 0.0005124048796678788",
            "extra": "mean: 3.2842786680604963 msec\nrounds: 185"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 29.904881299865078,
            "unit": "iter/sec",
            "range": "stddev: 0.0019020728653720879",
            "extra": "mean: 33.439356938845684 msec\nrounds: 31"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14872.26500912987,
            "unit": "iter/sec",
            "range": "stddev: 0.00042600432364853653",
            "extra": "mean: 67.23925369714125 usec\nrounds: 4767"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21740.4342205232,
            "unit": "iter/sec",
            "range": "stddev: 0.0005983402251687276",
            "extra": "mean: 45.99724135482029 usec\nrounds: 5963"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 36846.39302203923,
            "unit": "iter/sec",
            "range": "stddev: 0.000489109646064702",
            "extra": "mean: 27.139698569731426 usec\nrounds: 6181"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41676.389088594624,
            "unit": "iter/sec",
            "range": "stddev: 0.0003005222165457323",
            "extra": "mean: 23.99440119138501 usec\nrounds: 11799"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21356.316828732713,
            "unit": "iter/sec",
            "range": "stddev: 0.0004763814491311586",
            "extra": "mean: 46.824553504216766 usec\nrounds: 9075"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 41218.51994302206,
            "unit": "iter/sec",
            "range": "stddev: 0.0003589823452894305",
            "extra": "mean: 24.260939048329202 usec\nrounds: 16208"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 22818.419450324098,
            "unit": "iter/sec",
            "range": "stddev: 0.000569893576669534",
            "extra": "mean: 43.82424480262574 usec\nrounds: 9218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19209.941922225622,
            "unit": "iter/sec",
            "range": "stddev: 0.00040297705552359484",
            "extra": "mean: 52.05637810091527 usec\nrounds: 9332"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20337.794626378738,
            "unit": "iter/sec",
            "range": "stddev: 0.0005411525265376548",
            "extra": "mean: 49.169539685633836 usec\nrounds: 4514"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34396.70376152858,
            "unit": "iter/sec",
            "range": "stddev: 0.0003262429397259653",
            "extra": "mean: 29.072553199660444 usec\nrounds: 12760"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21214.384570675225,
            "unit": "iter/sec",
            "range": "stddev: 0.0005395838462772568",
            "extra": "mean: 47.13782748061927 usec\nrounds: 7283"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22355.61094887594,
            "unit": "iter/sec",
            "range": "stddev: 0.0004816420203244282",
            "extra": "mean: 44.73149950081238 usec\nrounds: 4538"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 55082.57557948204,
            "unit": "iter/sec",
            "range": "stddev: 0.0004416356297530523",
            "extra": "mean: 18.15456139223262 usec\nrounds: 8539"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 61223.33688438534,
            "unit": "iter/sec",
            "range": "stddev: 0.0004493019895956919",
            "extra": "mean: 16.333640910302037 usec\nrounds: 8092"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 56928.6158738143,
            "unit": "iter/sec",
            "range": "stddev: 0.0004333526907108838",
            "extra": "mean: 17.56585830606808 usec\nrounds: 7510"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 62845.054459708364,
            "unit": "iter/sec",
            "range": "stddev: 0.0003706727552019489",
            "extra": "mean: 15.912151061005549 usec\nrounds: 8384"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 55567.553596960686,
            "unit": "iter/sec",
            "range": "stddev: 0.00040758321050540964",
            "extra": "mean: 17.99611347393735 usec\nrounds: 6608"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 49792.208783194175,
            "unit": "iter/sec",
            "range": "stddev: 0.00045991741775217954",
            "extra": "mean: 20.08346334572567 usec\nrounds: 4633"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38055.14638647337,
            "unit": "iter/sec",
            "range": "stddev: 0.0003903777306576462",
            "extra": "mean: 26.277654797182656 usec\nrounds: 5373"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37077.38675159666,
            "unit": "iter/sec",
            "range": "stddev: 0.00040121909986092283",
            "extra": "mean: 26.97061706909366 usec\nrounds: 6362"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36629.0965349718,
            "unit": "iter/sec",
            "range": "stddev: 0.0004431102885480202",
            "extra": "mean: 27.30070066143306 usec\nrounds: 6352"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "161331703+OlehKyrtsun@users.noreply.github.com",
            "name": "OlehKyrtsun",
            "username": "OlehKyrtsun"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e940cb8bd56965cb6188e11cad9ba3ec203fb249",
          "message": "Merge pull request #67 from amsdal/release/16-09-24\n\nRelease/16 09 24",
          "timestamp": "2024-09-16T19:06:18+03:00",
          "tree_id": "4f1510e22447096b99bcab388962b7e54806ffa3",
          "url": "https://github.com/amsdal/amsdal-glue/commit/e940cb8bd56965cb6188e11cad9ba3ec203fb249"
        },
        "date": 1726502800855,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 46573.11289080808,
            "unit": "iter/sec",
            "range": "stddev: 0.000008302350498860774",
            "extra": "mean: 21.47161608768834 usec\nrounds: 18"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 3057.7205654748896,
            "unit": "iter/sec",
            "range": "stddev: 0.000028530286448673358",
            "extra": "mean: 327.0410027950647 usec\nrounds: 2095"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 316.16656928013475,
            "unit": "iter/sec",
            "range": "stddev: 0.0005577684545354483",
            "extra": "mean: 3.1628897459869156 msec\nrounds: 302"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.813266878739785,
            "unit": "iter/sec",
            "range": "stddev: 0.0005824680215816014",
            "extra": "mean: 31.43342693510931 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15129.179398977185,
            "unit": "iter/sec",
            "range": "stddev: 0.000400286486385279",
            "extra": "mean: 66.09743817748671 usec\nrounds: 4694"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 19940.73352282164,
            "unit": "iter/sec",
            "range": "stddev: 0.0007051337335825019",
            "extra": "mean: 50.14860656231762 usec\nrounds: 3996"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 37844.14475051901,
            "unit": "iter/sec",
            "range": "stddev: 0.00045347492636021715",
            "extra": "mean: 26.42416697727819 usec\nrounds: 5850"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 44980.81966524786,
            "unit": "iter/sec",
            "range": "stddev: 0.00028128937007179753",
            "extra": "mean: 22.231698031341104 usec\nrounds: 11515"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21856.759722868865,
            "unit": "iter/sec",
            "range": "stddev: 0.0004517243201251253",
            "extra": "mean: 45.75243598225101 usec\nrounds: 8809"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39457.80221714036,
            "unit": "iter/sec",
            "range": "stddev: 0.0004006085421162773",
            "extra": "mean: 25.343530146380093 usec\nrounds: 12141"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24732.36965821806,
            "unit": "iter/sec",
            "range": "stddev: 0.0004492577641072293",
            "extra": "mean: 40.43284221525132 usec\nrounds: 8566"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19414.373166015168,
            "unit": "iter/sec",
            "range": "stddev: 0.00037934253701178325",
            "extra": "mean: 51.508230085455374 usec\nrounds: 8516"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20886.170454166,
            "unit": "iter/sec",
            "range": "stddev: 0.00044232646692697917",
            "extra": "mean: 47.87857123901513 usec\nrounds: 7279"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33944.58105356957,
            "unit": "iter/sec",
            "range": "stddev: 0.0003849616023599556",
            "extra": "mean: 29.45978323968271 usec\nrounds: 13593"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21805.09122636401,
            "unit": "iter/sec",
            "range": "stddev: 0.0005009373818413877",
            "extra": "mean: 45.86084917594494 usec\nrounds: 9304"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21376.45672243292,
            "unit": "iter/sec",
            "range": "stddev: 0.0005812566102785725",
            "extra": "mean: 46.78043760875386 usec\nrounds: 3176"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 63578.614972271236,
            "unit": "iter/sec",
            "range": "stddev: 0.0003633047318746146",
            "extra": "mean: 15.72855905143787 usec\nrounds: 6624"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 66810.9236462914,
            "unit": "iter/sec",
            "range": "stddev: 0.00033515575348718753",
            "extra": "mean: 14.967612261943469 usec\nrounds: 7397"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 60460.55728703672,
            "unit": "iter/sec",
            "range": "stddev: 0.0003757512897560617",
            "extra": "mean: 16.539708611227258 usec\nrounds: 7331"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 56367.3877671636,
            "unit": "iter/sec",
            "range": "stddev: 0.0004024423371581252",
            "extra": "mean: 17.740754709632697 usec\nrounds: 8472"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 54932.05937829515,
            "unit": "iter/sec",
            "range": "stddev: 0.00046581984465728755",
            "extra": "mean: 18.204305669907612 usec\nrounds: 7356"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 57548.512462938634,
            "unit": "iter/sec",
            "range": "stddev: 0.000395651142568661",
            "extra": "mean: 17.376643760236238 usec\nrounds: 7543"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35046.685139187386,
            "unit": "iter/sec",
            "range": "stddev: 0.0005309643120420704",
            "extra": "mean: 28.533369019880627 usec\nrounds: 5123"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36873.26564074115,
            "unit": "iter/sec",
            "range": "stddev: 0.0004049083445626463",
            "extra": "mean: 27.119919611760757 usec\nrounds: 6162"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37388.66005602862,
            "unit": "iter/sec",
            "range": "stddev: 0.00043972350647446197",
            "extra": "mean: 26.746077513916102 usec\nrounds: 6113"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "90ae41194201036d7b3ce1ca8f3d8bc22f407df4",
          "message": "Merge pull request #69 from amsdal/feature/fixes-and-improvements\n\nFixes and improvements",
          "timestamp": "2024-10-14T15:23:21+03:00",
          "tree_id": "9d1dd2d96526056e9dc1a386df40e8f1ff21ac85",
          "url": "https://github.com/amsdal/amsdal-glue/commit/90ae41194201036d7b3ce1ca8f3d8bc22f407df4"
        },
        "date": 1728908652423,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47371.95803273178,
            "unit": "iter/sec",
            "range": "stddev: 0.000007161094086901524",
            "extra": "mean: 21.109534871010553 usec\nrounds: 21"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2555.6363315597737,
            "unit": "iter/sec",
            "range": "stddev: 0.00014374958765935893",
            "extra": "mean: 391.29197986854143 usec\nrounds: 1971"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 330.4368973936571,
            "unit": "iter/sec",
            "range": "stddev: 0.00008648832794395375",
            "extra": "mean: 3.0262964211550414 msec\nrounds: 306"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 32.64853348157561,
            "unit": "iter/sec",
            "range": "stddev: 0.00042290350630990896",
            "extra": "mean: 30.629247116545837 msec\nrounds: 33"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15030.368569637882,
            "unit": "iter/sec",
            "range": "stddev: 0.0004399127625569986",
            "extra": "mean: 66.53196795320451 usec\nrounds: 5676"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20999.391469789603,
            "unit": "iter/sec",
            "range": "stddev: 0.0007370661949197322",
            "extra": "mean: 47.620427546133044 usec\nrounds: 3465"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 37561.4144993206,
            "unit": "iter/sec",
            "range": "stddev: 0.0003796126211410539",
            "extra": "mean: 26.623065540252423 usec\nrounds: 5352"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40771.57362836632,
            "unit": "iter/sec",
            "range": "stddev: 0.0003085452988897707",
            "extra": "mean: 24.52689241565752 usec\nrounds: 11783"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21199.92855183455,
            "unit": "iter/sec",
            "range": "stddev: 0.00041310177912810586",
            "extra": "mean: 47.169970292822725 usec\nrounds: 8869"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 41724.35136051015,
            "unit": "iter/sec",
            "range": "stddev: 0.0002990057583732409",
            "extra": "mean: 23.966819552441173 usec\nrounds: 14886"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 22327.1871544778,
            "unit": "iter/sec",
            "range": "stddev: 0.0005474120944616186",
            "extra": "mean: 44.78844527441722 usec\nrounds: 5460"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18302.216787058285,
            "unit": "iter/sec",
            "range": "stddev: 0.0003369066003045591",
            "extra": "mean: 54.63819009657409 usec\nrounds: 8803"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23713.8430083375,
            "unit": "iter/sec",
            "range": "stddev: 0.000008785857159724987",
            "extra": "mean: 42.16946193193622 usec\nrounds: 1957"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 30672.704217227834,
            "unit": "iter/sec",
            "range": "stddev: 0.0005207577693696732",
            "extra": "mean: 32.60227702513211 usec\nrounds: 4986"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21973.830132465766,
            "unit": "iter/sec",
            "range": "stddev: 0.00028642082979800555",
            "extra": "mean: 45.50867982375662 usec\nrounds: 7766"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21154.571987831656,
            "unit": "iter/sec",
            "range": "stddev: 0.0004971132563421116",
            "extra": "mean: 47.27110529937506 usec\nrounds: 5434"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 66461.26352360386,
            "unit": "iter/sec",
            "range": "stddev: 0.00037872001958707863",
            "extra": "mean: 15.0463585400366 usec\nrounds: 9410"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 69491.00494486213,
            "unit": "iter/sec",
            "range": "stddev: 0.00033760876070694295",
            "extra": "mean: 14.390351683551755 usec\nrounds: 9348"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 54526.67844438661,
            "unit": "iter/sec",
            "range": "stddev: 0.0004036472278028248",
            "extra": "mean: 18.339646362650345 usec\nrounds: 8117"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 64582.613788457515,
            "unit": "iter/sec",
            "range": "stddev: 0.00036429331286967414",
            "extra": "mean: 15.484043480735124 usec\nrounds: 8287"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 60569.22923246688,
            "unit": "iter/sec",
            "range": "stddev: 0.0003490888118700713",
            "extra": "mean: 16.510033438958978 usec\nrounds: 8011"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 60532.57966249385,
            "unit": "iter/sec",
            "range": "stddev: 0.00033395076697071926",
            "extra": "mean: 16.52002947132951 usec\nrounds: 7888"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 39433.63766229014,
            "unit": "iter/sec",
            "range": "stddev: 0.00035593686797884716",
            "extra": "mean: 25.359060418518947 usec\nrounds: 6039"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34834.65229584855,
            "unit": "iter/sec",
            "range": "stddev: 0.00042785641101105397",
            "extra": "mean: 28.70704698031896 usec\nrounds: 3650"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41227.83768515971,
            "unit": "iter/sec",
            "range": "stddev: 0.00030616488708821776",
            "extra": "mean: 24.255455928506237 usec\nrounds: 6934"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "651f8fdfc34e55ba0cbb605e60841afbddbbbf8d",
          "message": "Merge pull request #70 from amsdal/feature/postgres-update-fix\n\nFixed postgres field update to DOUBLE PRECISION and BIGINT",
          "timestamp": "2024-10-15T15:35:31+03:00",
          "tree_id": "66cb30c05196b9131a8b9f49e5e581675e71bf17",
          "url": "https://github.com/amsdal/amsdal-glue/commit/651f8fdfc34e55ba0cbb605e60841afbddbbbf8d"
        },
        "date": 1728995753609,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48762.22807045429,
            "unit": "iter/sec",
            "range": "stddev: 0.000007561461618487112",
            "extra": "mean: 20.507676526904106 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2793.2560227825866,
            "unit": "iter/sec",
            "range": "stddev: 0.00011740719167592583",
            "extra": "mean: 358.00513516975064 usec\nrounds: 2211"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 318.3626667121428,
            "unit": "iter/sec",
            "range": "stddev: 0.0010234891386446613",
            "extra": "mean: 3.1410718170173513 msec\nrounds: 302"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.042872198029123,
            "unit": "iter/sec",
            "range": "stddev: 0.002086385611548698",
            "extra": "mean: 32.2135140595492 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14599.485075227964,
            "unit": "iter/sec",
            "range": "stddev: 0.00047372953377392647",
            "extra": "mean: 68.49556644273534 usec\nrounds: 5418"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22071.62341386105,
            "unit": "iter/sec",
            "range": "stddev: 0.0006071630676626913",
            "extra": "mean: 45.307043403612845 usec\nrounds: 6600"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 32995.75909008328,
            "unit": "iter/sec",
            "range": "stddev: 0.0005767484053589163",
            "extra": "mean: 30.30692511937224 usec\nrounds: 5269"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 43060.86693503772,
            "unit": "iter/sec",
            "range": "stddev: 0.00024769521132391077",
            "extra": "mean: 23.222941644640255 usec\nrounds: 10892"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 20606.40272476611,
            "unit": "iter/sec",
            "range": "stddev: 0.00040430766962721437",
            "extra": "mean: 48.52860605301745 usec\nrounds: 8604"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 40251.74233886758,
            "unit": "iter/sec",
            "range": "stddev: 0.0003546577267036678",
            "extra": "mean: 24.84364506712018 usec\nrounds: 14639"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21600.555970784164,
            "unit": "iter/sec",
            "range": "stddev: 0.0006231005725918352",
            "extra": "mean: 46.295104688627006 usec\nrounds: 5178"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18590.82352880889,
            "unit": "iter/sec",
            "range": "stddev: 0.0003045941788016604",
            "extra": "mean: 53.78997861231755 usec\nrounds: 7940"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20166.041196253587,
            "unit": "iter/sec",
            "range": "stddev: 0.0004082538585831566",
            "extra": "mean: 49.58831484415386 usec\nrounds: 8818"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35245.13583157587,
            "unit": "iter/sec",
            "range": "stddev: 0.00031309660882895867",
            "extra": "mean: 28.372709493265937 usec\nrounds: 12430"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20160.55373384904,
            "unit": "iter/sec",
            "range": "stddev: 0.0004301083308400705",
            "extra": "mean: 49.60181219234204 usec\nrounds: 8549"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22413.230846277387,
            "unit": "iter/sec",
            "range": "stddev: 0.0004689008223723494",
            "extra": "mean: 44.61650383465756 usec\nrounds: 5348"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 57420.724437565565,
            "unit": "iter/sec",
            "range": "stddev: 0.00041370134355360965",
            "extra": "mean: 17.41531493715854 usec\nrounds: 8563"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 67474.75420362638,
            "unit": "iter/sec",
            "range": "stddev: 0.00036836395915285775",
            "extra": "mean: 14.820357803485793 usec\nrounds: 8890"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 61114.83843724415,
            "unit": "iter/sec",
            "range": "stddev: 0.0003763455783907592",
            "extra": "mean: 16.362638363625084 usec\nrounds: 8055"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 55081.6615533441,
            "unit": "iter/sec",
            "range": "stddev: 0.0004175277534367366",
            "extra": "mean: 18.15486264936916 usec\nrounds: 8224"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 57886.20158217643,
            "unit": "iter/sec",
            "range": "stddev: 0.0004010492931211934",
            "extra": "mean: 17.275274118312627 usec\nrounds: 8213"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 56022.75921387487,
            "unit": "iter/sec",
            "range": "stddev: 0.0004151431261658313",
            "extra": "mean: 17.849888403074853 usec\nrounds: 7436"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37265.542765906,
            "unit": "iter/sec",
            "range": "stddev: 0.0004453069400484266",
            "extra": "mean: 26.83444076695143 usec\nrounds: 5934"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37000.92578775476,
            "unit": "iter/sec",
            "range": "stddev: 0.0004075254220719319",
            "extra": "mean: 27.02635079284811 usec\nrounds: 6182"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38603.398922755,
            "unit": "iter/sec",
            "range": "stddev: 0.0003975599633236896",
            "extra": "mean: 25.904454734698092 usec\nrounds: 6698"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7b8ce81673149c84d9808fb8ba1028c9013cdc7d",
          "message": "Merge pull request #71 from amsdal/feature/exception-fixes\n\nException fixes",
          "timestamp": "2024-10-18T12:39:29+03:00",
          "tree_id": "48edb0603527f3888c21d05d6878189d10b4a33b",
          "url": "https://github.com/amsdal/amsdal-glue/commit/7b8ce81673149c84d9808fb8ba1028c9013cdc7d"
        },
        "date": 1729244390954,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 46155.72030090105,
            "unit": "iter/sec",
            "range": "stddev: 0.000009432659707362432",
            "extra": "mean: 21.665786894468162 usec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2984.9855068133206,
            "unit": "iter/sec",
            "range": "stddev: 0.00006769252073286464",
            "extra": "mean: 335.01000179648094 usec\nrounds: 1937"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 314.35884762974075,
            "unit": "iter/sec",
            "range": "stddev: 0.000642070292771545",
            "extra": "mean: 3.181077954509566 msec\nrounds: 310"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.76953374999749,
            "unit": "iter/sec",
            "range": "stddev: 0.0006506734591841413",
            "extra": "mean: 31.476697387794655 msec\nrounds: 30"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14540.726145789877,
            "unit": "iter/sec",
            "range": "stddev: 0.00049153081879251",
            "extra": "mean: 68.77235634408396 usec\nrounds: 5195"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22625.574878935302,
            "unit": "iter/sec",
            "range": "stddev: 0.0006149903139031515",
            "extra": "mean: 44.19777200582924 usec\nrounds: 4905"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 36066.833929097724,
            "unit": "iter/sec",
            "range": "stddev: 0.0004588237521698294",
            "extra": "mean: 27.726303949103436 usec\nrounds: 5917"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40143.856486625984,
            "unit": "iter/sec",
            "range": "stddev: 0.0003127294267197575",
            "extra": "mean: 24.91041189162163 usec\nrounds: 11988"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21622.720948853155,
            "unit": "iter/sec",
            "range": "stddev: 0.00038998722496472367",
            "extra": "mean: 46.24764858989862 usec\nrounds: 9377"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39370.69914141755,
            "unit": "iter/sec",
            "range": "stddev: 0.0003490268154544468",
            "extra": "mean: 25.399599748230298 usec\nrounds: 16191"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23308.629114302385,
            "unit": "iter/sec",
            "range": "stddev: 0.0005006718141210994",
            "extra": "mean: 42.90256604522447 usec\nrounds: 8994"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18279.686155266707,
            "unit": "iter/sec",
            "range": "stddev: 0.0003717223593025959",
            "extra": "mean: 54.705534411589554 usec\nrounds: 9073"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20243.875293520552,
            "unit": "iter/sec",
            "range": "stddev: 0.00048731759011587774",
            "extra": "mean: 49.39765659987392 usec\nrounds: 5241"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34240.1077205308,
            "unit": "iter/sec",
            "range": "stddev: 0.0003199828380883718",
            "extra": "mean: 29.20551559481185 usec\nrounds: 13476"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21058.54337705678,
            "unit": "iter/sec",
            "range": "stddev: 0.0004457442761987343",
            "extra": "mean: 47.48666525005224 usec\nrounds: 8577"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20131.692533270172,
            "unit": "iter/sec",
            "range": "stddev: 0.0005554188445038946",
            "extra": "mean: 49.672922351032994 usec\nrounds: 4851"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 63361.06855053608,
            "unit": "iter/sec",
            "range": "stddev: 0.0003938848098322161",
            "extra": "mean: 15.78256211386983 usec\nrounds: 8624"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 62658.45757759703,
            "unit": "iter/sec",
            "range": "stddev: 0.000397398852316803",
            "extra": "mean: 15.959537445708543 usec\nrounds: 6863"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 50750.190341413814,
            "unit": "iter/sec",
            "range": "stddev: 0.0004909847465755803",
            "extra": "mean: 19.704359594962295 usec\nrounds: 4491"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 65184.713459913815,
            "unit": "iter/sec",
            "range": "stddev: 0.00032367349355846506",
            "extra": "mean: 15.341020109185 usec\nrounds: 8494"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 55212.12658951029,
            "unit": "iter/sec",
            "range": "stddev: 0.0004682688761073555",
            "extra": "mean: 18.11196310974896 usec\nrounds: 7655"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 58068.31423333168,
            "unit": "iter/sec",
            "range": "stddev: 0.00036611348915576163",
            "extra": "mean: 17.2210957594149 usec\nrounds: 7798"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37225.49834741861,
            "unit": "iter/sec",
            "range": "stddev: 0.0004314166737087937",
            "extra": "mean: 26.863307259641957 usec\nrounds: 5317"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35756.958051545545,
            "unit": "iter/sec",
            "range": "stddev: 0.000409576671779109",
            "extra": "mean: 27.966584812904024 usec\nrounds: 6247"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34609.994695901776,
            "unit": "iter/sec",
            "range": "stddev: 0.000462200908058175",
            "extra": "mean: 28.893387843206217 usec\nrounds: 3978"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f43f493c3aba87976914d2f8a51da4bc105d28f7",
          "message": "Merge pull request #72 from amsdal/feature/jsonb-field\n\nJSONB field in postgres connection",
          "timestamp": "2024-10-18T13:30:41+03:00",
          "tree_id": "db89194530f5be0fee7a4abf0b96e73c6d3226b6",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f43f493c3aba87976914d2f8a51da4bc105d28f7"
        },
        "date": 1729247464587,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 26538.9095402961,
            "unit": "iter/sec",
            "range": "stddev: 0.000011854227615819644",
            "extra": "mean: 37.68052332676374 usec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2523.0336349542463,
            "unit": "iter/sec",
            "range": "stddev: 0.00014426345929625145",
            "extra": "mean: 396.3482635133932 usec\nrounds: 1121"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 324.20992917298986,
            "unit": "iter/sec",
            "range": "stddev: 0.00015226277023094805",
            "extra": "mean: 3.084421265415429 msec\nrounds: 303"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 32.00808252344194,
            "unit": "iter/sec",
            "range": "stddev: 0.0004908310716629725",
            "extra": "mean: 31.242108903825283 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14863.275013499631,
            "unit": "iter/sec",
            "range": "stddev: 0.00046745252071072436",
            "extra": "mean: 67.27992310522046 usec\nrounds: 5532"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22043.971303322585,
            "unit": "iter/sec",
            "range": "stddev: 0.0006275564953011926",
            "extra": "mean: 45.36387687318731 usec\nrounds: 6714"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 34229.743182918675,
            "unit": "iter/sec",
            "range": "stddev: 0.0005576999387578525",
            "extra": "mean: 29.214358829867585 usec\nrounds: 5569"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39182.638254283855,
            "unit": "iter/sec",
            "range": "stddev: 0.0003504163178786339",
            "extra": "mean: 25.521507600133834 usec\nrounds: 11905"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21636.56065614204,
            "unit": "iter/sec",
            "range": "stddev: 0.0004298166699669442",
            "extra": "mean: 46.21806653527102 usec\nrounds: 10326"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 40665.94882321344,
            "unit": "iter/sec",
            "range": "stddev: 0.00034840618372324045",
            "extra": "mean: 24.590598004912838 usec\nrounds: 12208"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 22952.652775853305,
            "unit": "iter/sec",
            "range": "stddev: 0.000467700202495641",
            "extra": "mean: 43.56794875806347 usec\nrounds: 9184"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18643.488652439657,
            "unit": "iter/sec",
            "range": "stddev: 0.00040293142975552976",
            "extra": "mean: 53.63802980453133 usec\nrounds: 8016"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22002.550933644976,
            "unit": "iter/sec",
            "range": "stddev: 0.0003408939336143945",
            "extra": "mean: 45.44927554154006 usec\nrounds: 9048"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34414.14191337894,
            "unit": "iter/sec",
            "range": "stddev: 0.00032985268696268807",
            "extra": "mean: 29.057821709372252 usec\nrounds: 13058"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20333.19481109717,
            "unit": "iter/sec",
            "range": "stddev: 0.00047094297032887846",
            "extra": "mean: 49.18066291551162 usec\nrounds: 8509"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22492.353368145494,
            "unit": "iter/sec",
            "range": "stddev: 0.000506822420754941",
            "extra": "mean: 44.45955403742844 usec\nrounds: 4731"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 66827.47013207249,
            "unit": "iter/sec",
            "range": "stddev: 0.000353728773821818",
            "extra": "mean: 14.96390628021201 usec\nrounds: 9029"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 61071.28910896697,
            "unit": "iter/sec",
            "range": "stddev: 0.00037403860819132075",
            "extra": "mean: 16.374306398146295 usec\nrounds: 9079"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 57972.24924833093,
            "unit": "iter/sec",
            "range": "stddev: 0.0004484754069160647",
            "extra": "mean: 17.24963259086917 usec\nrounds: 7367"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 65023.631102584804,
            "unit": "iter/sec",
            "range": "stddev: 0.00035781040316019134",
            "extra": "mean: 15.379024256925085 usec\nrounds: 8478"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 58295.02624840362,
            "unit": "iter/sec",
            "range": "stddev: 0.00038931905550922016",
            "extra": "mean: 17.15412213280176 usec\nrounds: 7196"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 52452.49516022242,
            "unit": "iter/sec",
            "range": "stddev: 0.0004375403855921574",
            "extra": "mean: 19.06486997320872 usec\nrounds: 4596"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 39596.35951492325,
            "unit": "iter/sec",
            "range": "stddev: 0.00037338989836523036",
            "extra": "mean: 25.25484696700755 usec\nrounds: 5937"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38103.042667933165,
            "unit": "iter/sec",
            "range": "stddev: 0.0003862721370424975",
            "extra": "mean: 26.24462326315956 usec\nrounds: 6336"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38986.136010794056,
            "unit": "iter/sec",
            "range": "stddev: 0.00039457734756861453",
            "extra": "mean: 25.650143931245992 usec\nrounds: 6582"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ca495709a6bde276b14862092128bc83e5eaa086",
          "message": "Merge pull request #73 from amsdal/bugfix/thread-safe-container-switch\n\nBugfix/thread safe container switch",
          "timestamp": "2024-10-25T13:42:22+03:00",
          "tree_id": "d98706e6776e225f79ba5afddd92c2a2c14c3b30",
          "url": "https://github.com/amsdal/amsdal-glue/commit/ca495709a6bde276b14862092128bc83e5eaa086"
        },
        "date": 1729852961399,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 26429.687783067497,
            "unit": "iter/sec",
            "range": "stddev: 0.000011625781575180323",
            "extra": "mean: 37.836239618413586 usec\nrounds: 17"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2959.087657925755,
            "unit": "iter/sec",
            "range": "stddev: 0.00007076075843896867",
            "extra": "mean: 337.9419995624511 usec\nrounds: 1159"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 321.7354728880623,
            "unit": "iter/sec",
            "range": "stddev: 0.00035432920542221766",
            "extra": "mean: 3.108143441640078 msec\nrounds: 314"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 32.346213581631766,
            "unit": "iter/sec",
            "range": "stddev: 0.0004047837003452945",
            "extra": "mean: 30.915519600966945 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14717.872450564799,
            "unit": "iter/sec",
            "range": "stddev: 0.0004668868534044814",
            "extra": "mean: 67.94460295527463 usec\nrounds: 5618"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21529.489371424792,
            "unit": "iter/sec",
            "range": "stddev: 0.0006424389910236254",
            "extra": "mean: 46.44792000163548 usec\nrounds: 6322"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 45600.16338859773,
            "unit": "iter/sec",
            "range": "stddev: 0.000009128351282419443",
            "extra": "mean: 21.929745985297256 usec\nrounds: 4173"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35759.70281076886,
            "unit": "iter/sec",
            "range": "stddev: 0.0005538235528749057",
            "extra": "mean: 27.964438219516044 usec\nrounds: 6260"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21707.398680938524,
            "unit": "iter/sec",
            "range": "stddev: 0.0003114448509388016",
            "extra": "mean: 46.06724254242907 usec\nrounds: 6587"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39279.44003715134,
            "unit": "iter/sec",
            "range": "stddev: 0.0003460069320335769",
            "extra": "mean: 25.458611402152844 usec\nrounds: 14820"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21808.025604164155,
            "unit": "iter/sec",
            "range": "stddev: 0.000600069455395611",
            "extra": "mean: 45.85467837166579 usec\nrounds: 5419"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18596.288147859632,
            "unit": "iter/sec",
            "range": "stddev: 0.0003180071273408156",
            "extra": "mean: 53.77417213849187 usec\nrounds: 7866"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20339.790527350564,
            "unit": "iter/sec",
            "range": "stddev: 0.00046835382986616225",
            "extra": "mean: 49.164714781861555 usec\nrounds: 5054"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33875.01435016585,
            "unit": "iter/sec",
            "range": "stddev: 0.00031836791338533244",
            "extra": "mean: 29.52028269753645 usec\nrounds: 12245"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20754.591620369,
            "unit": "iter/sec",
            "range": "stddev: 0.00042254197739172",
            "extra": "mean: 48.18210920703343 usec\nrounds: 9052"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21015.551545168615,
            "unit": "iter/sec",
            "range": "stddev: 0.0005433290829862076",
            "extra": "mean: 47.5838094399143 usec\nrounds: 4195"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 64894.19666603504,
            "unit": "iter/sec",
            "range": "stddev: 0.00035395041899658554",
            "extra": "mean: 15.409698422592385 usec\nrounds: 7243"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 57748.3861470103,
            "unit": "iter/sec",
            "range": "stddev: 0.0004022911354212574",
            "extra": "mean: 17.31650123441192 usec\nrounds: 8237"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 56898.68784274927,
            "unit": "iter/sec",
            "range": "stddev: 0.0004363274574920079",
            "extra": "mean: 17.57509773799524 usec\nrounds: 6902"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 62691.56120524876,
            "unit": "iter/sec",
            "range": "stddev: 0.0003671197498697547",
            "extra": "mean: 15.951110177748713 usec\nrounds: 8112"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 56301.26078879795,
            "unit": "iter/sec",
            "range": "stddev: 0.00041059566119767114",
            "extra": "mean: 17.761591587642855 usec\nrounds: 7299"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 55999.623379986944,
            "unit": "iter/sec",
            "range": "stddev: 0.0004082372608214114",
            "extra": "mean: 17.85726295361798 usec\nrounds: 6704"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38211.68403378527,
            "unit": "iter/sec",
            "range": "stddev: 0.00041913088185766836",
            "extra": "mean: 26.170005988635292 usec\nrounds: 5887"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37100.46917357266,
            "unit": "iter/sec",
            "range": "stddev: 0.0003905451906617059",
            "extra": "mean: 26.953837034285225 usec\nrounds: 6511"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37641.62557628487,
            "unit": "iter/sec",
            "range": "stddev: 0.00043396519653513937",
            "extra": "mean: 26.56633407006801 usec\nrounds: 5763"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ed6dcff2425f43102cec082690cbf741cedd41e0",
          "message": "Merge pull request #74 from amsdal/bugfix/fix-version\n\nFixed core version",
          "timestamp": "2024-10-25T13:48:14+03:00",
          "tree_id": "17bcf6f07bce61fb6c526e47348cf6bd7ab63fed",
          "url": "https://github.com/amsdal/amsdal-glue/commit/ed6dcff2425f43102cec082690cbf741cedd41e0"
        },
        "date": 1729853341201,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 50266.010464014624,
            "unit": "iter/sec",
            "range": "stddev: 0.000007283466464693586",
            "extra": "mean: 19.894158911137353 usec\nrounds: 21"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 3091.1573916484076,
            "unit": "iter/sec",
            "range": "stddev: 0.000031232072561596965",
            "extra": "mean: 323.5034238961008 usec\nrounds: 2250"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 314.9054096723614,
            "unit": "iter/sec",
            "range": "stddev: 0.0011138733331901732",
            "extra": "mean: 3.1755567522337422 msec\nrounds: 312"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 32.04720058072507,
            "unit": "iter/sec",
            "range": "stddev: 0.0014532931402046435",
            "extra": "mean: 31.203973572701216 msec\nrounds: 28"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14739.286115770787,
            "unit": "iter/sec",
            "range": "stddev: 0.0004930934198992351",
            "extra": "mean: 67.84589105235001 usec\nrounds: 5584"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21659.90293773984,
            "unit": "iter/sec",
            "range": "stddev: 0.0006420993156212276",
            "extra": "mean: 46.168258596284716 usec\nrounds: 5610"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 46227.04038297045,
            "unit": "iter/sec",
            "range": "stddev: 0.000009030418428837567",
            "extra": "mean: 21.632360447812474 usec\nrounds: 4069"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 38078.994147654266,
            "unit": "iter/sec",
            "range": "stddev: 0.0004304403992664099",
            "extra": "mean: 26.26119786994431 usec\nrounds: 11933"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 20666.766611097308,
            "unit": "iter/sec",
            "range": "stddev: 0.0004355419011244787",
            "extra": "mean: 48.38686277431691 usec\nrounds: 8787"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 42365.13368799908,
            "unit": "iter/sec",
            "range": "stddev: 0.0003222834283909943",
            "extra": "mean: 23.604315930278148 usec\nrounds: 12713"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23092.799038363544,
            "unit": "iter/sec",
            "range": "stddev: 0.0004266437352982215",
            "extra": "mean: 43.30354230072858 usec\nrounds: 9071"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18722.19022109573,
            "unit": "iter/sec",
            "range": "stddev: 0.0003421911794101574",
            "extra": "mean: 53.41255420389988 usec\nrounds: 8876"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20998.93411474349,
            "unit": "iter/sec",
            "range": "stddev: 0.00038011895526206296",
            "extra": "mean: 47.62146471510158 usec\nrounds: 8915"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34031.39862683824,
            "unit": "iter/sec",
            "range": "stddev: 0.0003473831771882955",
            "extra": "mean: 29.384628324131477 usec\nrounds: 12686"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19774.333934193084,
            "unit": "iter/sec",
            "range": "stddev: 0.0005368576622506646",
            "extra": "mean: 50.57060345637407 usec\nrounds: 5035"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 23649.884824307253,
            "unit": "iter/sec",
            "range": "stddev: 0.00036783252569734304",
            "extra": "mean: 42.283504018260764 usec\nrounds: 5290"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 65282.046928214484,
            "unit": "iter/sec",
            "range": "stddev: 0.0003739384774112141",
            "extra": "mean: 15.318147133156243 usec\nrounds: 8064"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 62729.423776454794,
            "unit": "iter/sec",
            "range": "stddev: 0.0003422158567211962",
            "extra": "mean: 15.941482318786187 usec\nrounds: 9476"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 60738.19517878913,
            "unit": "iter/sec",
            "range": "stddev: 0.000395478974062867",
            "extra": "mean: 16.46410462241094 usec\nrounds: 8714"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 65167.24046091432,
            "unit": "iter/sec",
            "range": "stddev: 0.00034566713798638054",
            "extra": "mean: 15.345133427888126 usec\nrounds: 8584"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 53659.68645526958,
            "unit": "iter/sec",
            "range": "stddev: 0.0003987494195679223",
            "extra": "mean: 18.63596427894886 usec\nrounds: 8083"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 58511.26223663237,
            "unit": "iter/sec",
            "range": "stddev: 0.00038776412011114935",
            "extra": "mean: 17.090726840856394 usec\nrounds: 7940"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 49051.29008280167,
            "unit": "iter/sec",
            "range": "stddev: 0.00000805283629935979",
            "extra": "mean: 20.386823635258867 usec\nrounds: 3526"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36868.72384743586,
            "unit": "iter/sec",
            "range": "stddev: 0.00045621833144649535",
            "extra": "mean: 27.123260467002787 usec\nrounds: 6240"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 39923.47951100817,
            "unit": "iter/sec",
            "range": "stddev: 0.0003417074620263428",
            "extra": "mean: 25.047916971371908 usec\nrounds: 5832"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "e1fd5b3050ffb589bfeeb0403462282b36041ccd",
          "message": "Merge pull request #75 from amsdal/feature/async-connections\n\nAsync connections",
          "timestamp": "2024-11-19T12:52:09+02:00",
          "tree_id": "2984c0d40e65261efe0b6c11f9ed88fb5120a94a",
          "url": "https://github.com/amsdal/amsdal-glue/commit/e1fd5b3050ffb589bfeeb0403462282b36041ccd"
        },
        "date": 1732013580985,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47396.61275513808,
            "unit": "iter/sec",
            "range": "stddev: 0.00000848292985457534",
            "extra": "mean: 21.098554134368896 usec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2833.2712704118417,
            "unit": "iter/sec",
            "range": "stddev: 0.0003199409483996426",
            "extra": "mean: 352.94890766129885 usec\nrounds: 2056"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 305.96000196298803,
            "unit": "iter/sec",
            "range": "stddev: 0.0006419122762391998",
            "extra": "mean: 3.268401077213256 msec\nrounds: 304"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 31.303521816237314,
            "unit": "iter/sec",
            "range": "stddev: 0.0018976224777342602",
            "extra": "mean: 31.94528736639768 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14411.219942121694,
            "unit": "iter/sec",
            "range": "stddev: 0.000515814250634228",
            "extra": "mean: 69.39037805378014 usec\nrounds: 5366"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20991.075684281488,
            "unit": "iter/sec",
            "range": "stddev: 0.0006820717160162282",
            "extra": "mean: 47.639292766154846 usec\nrounds: 5772"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 34516.78750191951,
            "unit": "iter/sec",
            "range": "stddev: 0.0005118029866650776",
            "extra": "mean: 28.97140992464577 usec\nrounds: 5985"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 38749.71068159472,
            "unit": "iter/sec",
            "range": "stddev: 0.0003604851208288353",
            "extra": "mean: 25.806644292572187 usec\nrounds: 12085"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21077.057088940033,
            "unit": "iter/sec",
            "range": "stddev: 0.0004740065200190278",
            "extra": "mean: 47.444953808316036 usec\nrounds: 9833"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39328.49468239168,
            "unit": "iter/sec",
            "range": "stddev: 0.0003488583181267546",
            "extra": "mean: 25.426856737736376 usec\nrounds: 13680"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21847.849998018937,
            "unit": "iter/sec",
            "range": "stddev: 0.0005072639995749047",
            "extra": "mean: 45.77109418504225 usec\nrounds: 8984"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18131.824710561326,
            "unit": "iter/sec",
            "range": "stddev: 0.00040842970937112947",
            "extra": "mean: 55.15164722596979 usec\nrounds: 8650"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20661.630198270577,
            "unit": "iter/sec",
            "range": "stddev: 0.0004366986124072208",
            "extra": "mean: 48.398891588123675 usec\nrounds: 6941"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32964.50093850631,
            "unit": "iter/sec",
            "range": "stddev: 0.0003364608188949466",
            "extra": "mean: 30.335663259864052 usec\nrounds: 12497"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20758.32480805012,
            "unit": "iter/sec",
            "range": "stddev: 0.00044250380973637443",
            "extra": "mean: 48.17344411203152 usec\nrounds: 8278"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20643.177798291603,
            "unit": "iter/sec",
            "range": "stddev: 0.0005255016738182991",
            "extra": "mean: 48.442154099101856 usec\nrounds: 5124"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 61048.68452877518,
            "unit": "iter/sec",
            "range": "stddev: 0.00042775624404922056",
            "extra": "mean: 16.380369335045245 usec\nrounds: 7537"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 65588.33275874169,
            "unit": "iter/sec",
            "range": "stddev: 0.0003611633688779202",
            "extra": "mean: 15.24661411471416 usec\nrounds: 7780"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 60762.61124467523,
            "unit": "iter/sec",
            "range": "stddev: 0.00035494237939084244",
            "extra": "mean: 16.45748889844875 usec\nrounds: 7297"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 53803.651191255405,
            "unit": "iter/sec",
            "range": "stddev: 0.0004256713039105653",
            "extra": "mean: 18.586099230427838 usec\nrounds: 8115"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 54230.87382326046,
            "unit": "iter/sec",
            "range": "stddev: 0.0004588249868974674",
            "extra": "mean: 18.439680748258287 usec\nrounds: 7771"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 54867.545130433224,
            "unit": "iter/sec",
            "range": "stddev: 0.0004010600181095515",
            "extra": "mean: 18.22571062041799 usec\nrounds: 6748"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36277.08120502897,
            "unit": "iter/sec",
            "range": "stddev: 0.0004608786347655934",
            "extra": "mean: 27.56561351637555 usec\nrounds: 5265"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36434.782051306414,
            "unit": "iter/sec",
            "range": "stddev: 0.0004047613771712436",
            "extra": "mean: 27.44630113587145 usec\nrounds: 6428"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37023.323965526666,
            "unit": "iter/sec",
            "range": "stddev: 0.00044424752039060966",
            "extra": "mean: 27.01000053185729 usec\nrounds: 6367"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "60bd115accf810397158ca8fb3a886f3ca32800e",
          "message": "Merge pull request #76 from amsdal/async-postgres-connection\n\nAsync postgres connection",
          "timestamp": "2024-12-05T14:49:50+02:00",
          "tree_id": "c4d5075c6ce4ac21596f54b7628e1e276c79e09c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/60bd115accf810397158ca8fb3a886f3ca32800e"
        },
        "date": 1733403041783,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 41774.48323172119,
            "unit": "iter/sec",
            "range": "stddev: 0.0002591896616884309",
            "extra": "mean: 23.93805793965289 usec\nrounds: 2881"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2894.259128454213,
            "unit": "iter/sec",
            "range": "stddev: 0.00007316214097836265",
            "extra": "mean: 345.5115646587205 usec\nrounds: 2187"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 311.652341143896,
            "unit": "iter/sec",
            "range": "stddev: 0.0005175236714849614",
            "extra": "mean: 3.2087036353700302 msec\nrounds: 289"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 29.65845792115986,
            "unit": "iter/sec",
            "range": "stddev: 0.002561645383156541",
            "extra": "mean: 33.717194692261764 msec\nrounds: 31"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14539.20345000094,
            "unit": "iter/sec",
            "range": "stddev: 0.00044875001243950715",
            "extra": "mean: 68.7795588966695 usec\nrounds: 4783"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20170.201954317785,
            "unit": "iter/sec",
            "range": "stddev: 0.0007036012327412733",
            "extra": "mean: 49.57808564658087 usec\nrounds: 5116"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31492.08319030313,
            "unit": "iter/sec",
            "range": "stddev: 0.0006499834443772247",
            "extra": "mean: 31.754012395976222 usec\nrounds: 4969"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40310.49305155057,
            "unit": "iter/sec",
            "range": "stddev: 0.0002919545219102813",
            "extra": "mean: 24.80743658285604 usec\nrounds: 10992"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 19148.924181350176,
            "unit": "iter/sec",
            "range": "stddev: 0.0005655886582706505",
            "extra": "mean: 52.222254917795105 usec\nrounds: 4260"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39622.58004200596,
            "unit": "iter/sec",
            "range": "stddev: 0.0003106618067215941",
            "extra": "mean: 25.238134390538118 usec\nrounds: 13279"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21732.925987915514,
            "unit": "iter/sec",
            "range": "stddev: 0.0005114208461122247",
            "extra": "mean: 46.013132357605464 usec\nrounds: 8822"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 17742.75069581285,
            "unit": "iter/sec",
            "range": "stddev: 0.000430344536383214",
            "extra": "mean: 56.361046668823015 usec\nrounds: 8458"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20317.432655506225,
            "unit": "iter/sec",
            "range": "stddev: 0.0004551923573946105",
            "extra": "mean: 49.21881701076981 usec\nrounds: 6972"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 30829.357728212995,
            "unit": "iter/sec",
            "range": "stddev: 0.00042979538806353255",
            "extra": "mean: 32.43661476232656 usec\nrounds: 10922"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22605.69497091255,
            "unit": "iter/sec",
            "range": "stddev: 0.000010766024980167828",
            "extra": "mean: 44.2366404256419 usec\nrounds: 4416"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 18687.683796448524,
            "unit": "iter/sec",
            "range": "stddev: 0.0007205704089859737",
            "extra": "mean: 53.51117938917843 usec\nrounds: 5001"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 59903.59606211758,
            "unit": "iter/sec",
            "range": "stddev: 0.0004553403072059124",
            "extra": "mean: 16.69348863402192 usec\nrounds: 7993"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 59503.25450766259,
            "unit": "iter/sec",
            "range": "stddev: 0.00043429005542840025",
            "extra": "mean: 16.805803451830084 usec\nrounds: 6826"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 55827.91125029082,
            "unit": "iter/sec",
            "range": "stddev: 0.0004212495375839823",
            "extra": "mean: 17.91218724835941 usec\nrounds: 7383"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63046.48793618781,
            "unit": "iter/sec",
            "range": "stddev: 0.0003496730372882308",
            "extra": "mean: 15.8613117516101 usec\nrounds: 7924"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 46585.0808444031,
            "unit": "iter/sec",
            "range": "stddev: 0.00048350175042666016",
            "extra": "mean: 21.4660999159808 usec\nrounds: 6717"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 54298.705185177394,
            "unit": "iter/sec",
            "range": "stddev: 0.0004603726720520483",
            "extra": "mean: 18.416645417043622 usec\nrounds: 7076"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 47081.33062628126,
            "unit": "iter/sec",
            "range": "stddev: 0.000009226031255650504",
            "extra": "mean: 21.239841497635798 usec\nrounds: 5690"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 32110.579928411276,
            "unit": "iter/sec",
            "range": "stddev: 0.0005837886862379871",
            "extra": "mean: 31.14238367010012 usec\nrounds: 5701"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34120.56601570631,
            "unit": "iter/sec",
            "range": "stddev: 0.00048724125801212693",
            "extra": "mean: 29.307837377014266 usec\nrounds: 3999"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d8fc925bb846b3b8c3b508077f5b858373c4ea96",
          "message": "Merge pull request #77 from amsdal/feauture/async-safe-descriptor\n\nAsync safe descriptor",
          "timestamp": "2024-12-18T18:55:12+02:00",
          "tree_id": "d017b7cf62a1da272224472a683ef2200c5b8850",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d8fc925bb846b3b8c3b508077f5b858373c4ea96"
        },
        "date": 1734540966560,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 23097.65526323083,
            "unit": "iter/sec",
            "range": "stddev: 0.00039920155399823684",
            "extra": "mean: 43.2944378381082 usec\nrounds: 2302"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 3083.5236090037147,
            "unit": "iter/sec",
            "range": "stddev: 0.00003620160675239771",
            "extra": "mean: 324.3043111718219 usec\nrounds: 1150"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 313.7471973005409,
            "unit": "iter/sec",
            "range": "stddev: 0.0006692957597418873",
            "extra": "mean: 3.1872794676858645 msec\nrounds: 312"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 29.999796013803504,
            "unit": "iter/sec",
            "range": "stddev: 0.005619935961245654",
            "extra": "mean: 33.33355998620391 msec\nrounds: 32"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15056.537506355735,
            "unit": "iter/sec",
            "range": "stddev: 0.0004470667714181034",
            "extra": "mean: 66.41633241227443 usec\nrounds: 4596"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20887.12681516496,
            "unit": "iter/sec",
            "range": "stddev: 0.0006824453303518939",
            "extra": "mean: 47.876379018006276 usec\nrounds: 5569"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 33168.90237727857,
            "unit": "iter/sec",
            "range": "stddev: 0.0005903862348264553",
            "extra": "mean: 30.14872149296752 usec\nrounds: 5388"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41518.18101724121,
            "unit": "iter/sec",
            "range": "stddev: 0.0002852340207444226",
            "extra": "mean: 24.08583361551247 usec\nrounds: 11366"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 20772.930459339976,
            "unit": "iter/sec",
            "range": "stddev: 0.0004876542634020034",
            "extra": "mean: 48.13957289065961 usec\nrounds: 7280"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39691.146049267656,
            "unit": "iter/sec",
            "range": "stddev: 0.00034184866268600775",
            "extra": "mean: 25.19453579795162 usec\nrounds: 12661"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 22053.31536402691,
            "unit": "iter/sec",
            "range": "stddev: 0.0005273936302524611",
            "extra": "mean: 45.344656052540174 usec\nrounds: 8909"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 17369.318632395978,
            "unit": "iter/sec",
            "range": "stddev: 0.0005457118023792606",
            "extra": "mean: 57.572782281446166 usec\nrounds: 4930"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23115.721360762724,
            "unit": "iter/sec",
            "range": "stddev: 0.000011726252569900618",
            "extra": "mean: 43.260601059910165 usec\nrounds: 4398"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33376.18665902767,
            "unit": "iter/sec",
            "range": "stddev: 0.00037866801098105805",
            "extra": "mean: 29.961481526216165 usec\nrounds: 12978"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19022.77875431441,
            "unit": "iter/sec",
            "range": "stddev: 0.0006446937446736833",
            "extra": "mean: 52.568555462655404 usec\nrounds: 4768"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 20822.919828535294,
            "unit": "iter/sec",
            "range": "stddev: 0.0005159120453582389",
            "extra": "mean: 48.024004713768385 usec\nrounds: 5039"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 61268.90610619863,
            "unit": "iter/sec",
            "range": "stddev: 0.000443485880214751",
            "extra": "mean: 16.321492638805726 usec\nrounds: 8430"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 60527.40702950633,
            "unit": "iter/sec",
            "range": "stddev: 0.0004506366481778904",
            "extra": "mean: 16.521441262344396 usec\nrounds: 7334"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 57884.8737718197,
            "unit": "iter/sec",
            "range": "stddev: 0.00042042270991943676",
            "extra": "mean: 17.27567039261358 usec\nrounds: 7725"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 60098.014244460464,
            "unit": "iter/sec",
            "range": "stddev: 0.00039038915912523403",
            "extra": "mean: 16.639484891003285 usec\nrounds: 7967"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 49566.28943197796,
            "unit": "iter/sec",
            "range": "stddev: 0.00048483651289221057",
            "extra": "mean: 20.175002233571366 usec\nrounds: 5236"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 57526.48255450748,
            "unit": "iter/sec",
            "range": "stddev: 0.0003709892965556018",
            "extra": "mean: 17.383298188838165 usec\nrounds: 7332"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 25460.458667770195,
            "unit": "iter/sec",
            "range": "stddev: 0.0007862425740194534",
            "extra": "mean: 39.27659014508945 usec\nrounds: 1807"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38046.439890276946,
            "unit": "iter/sec",
            "range": "stddev: 0.0003457421715271723",
            "extra": "mean: 26.283668140407467 usec\nrounds: 6100"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37165.433463691974,
            "unit": "iter/sec",
            "range": "stddev: 0.0004695687090938663",
            "extra": "mean: 26.906722370853817 usec\nrounds: 6441"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ef702f0c6238c4b86939d6d998b6ef0ab873576",
          "message": "Merge pull request #78 from amsdal/feature/postgres-lock\n\nPostgres select for update",
          "timestamp": "2025-02-06T20:25:32+02:00",
          "tree_id": "24e3e3b6a4951856e698c9146c98ff059bae2add",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2ef702f0c6238c4b86939d6d998b6ef0ab873576"
        },
        "date": 1738866469477,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 34823.52063195971,
            "unit": "iter/sec",
            "range": "stddev: 0.00020066911475501945",
            "extra": "mean: 28.71622345623026 usec\nrounds: 3940"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2826.9485830535214,
            "unit": "iter/sec",
            "range": "stddev: 0.00010485425743376018",
            "extra": "mean: 353.7383049676314 usec\nrounds: 2376"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 319.7160999135377,
            "unit": "iter/sec",
            "range": "stddev: 0.0013619171484671917",
            "extra": "mean: 3.1277749236601933 msec\nrounds: 314"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 32.939519177107165,
            "unit": "iter/sec",
            "range": "stddev: 0.0005627424997527314",
            "extra": "mean: 30.358670222939864 msec\nrounds: 33"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15763.469143621913,
            "unit": "iter/sec",
            "range": "stddev: 0.00034876014944345185",
            "extra": "mean: 63.43781250744618 usec\nrounds: 5684"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 24366.893235552798,
            "unit": "iter/sec",
            "range": "stddev: 0.0004232386160197297",
            "extra": "mean: 41.03929008647432 usec\nrounds: 6566"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 39652.98224221751,
            "unit": "iter/sec",
            "range": "stddev: 0.00034031778361866966",
            "extra": "mean: 25.218784148227964 usec\nrounds: 6674"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 44331.40291743324,
            "unit": "iter/sec",
            "range": "stddev: 0.00018768771128181477",
            "extra": "mean: 22.557373198012463 usec\nrounds: 15491"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22090.068382751564,
            "unit": "iter/sec",
            "range": "stddev: 0.0003286551648750753",
            "extra": "mean: 45.26921251094103 usec\nrounds: 10557"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 43182.955077589606,
            "unit": "iter/sec",
            "range": "stddev: 0.000249301650635633",
            "extra": "mean: 23.157285049233785 usec\nrounds: 17574"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23250.936952492077,
            "unit": "iter/sec",
            "range": "stddev: 0.0004597613033108271",
            "extra": "mean: 43.009019466323835 usec\nrounds: 5674"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19710.879185730453,
            "unit": "iter/sec",
            "range": "stddev: 0.0001967484462507343",
            "extra": "mean: 50.73340415601262 usec\nrounds: 9953"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22159.030693343462,
            "unit": "iter/sec",
            "range": "stddev: 0.00027358851410919636",
            "extra": "mean: 45.128327761213775 usec\nrounds: 10083"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 36365.022820379425,
            "unit": "iter/sec",
            "range": "stddev: 0.0002328992085989719",
            "extra": "mean: 27.498951532063586 usec\nrounds: 15548"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21828.711514301547,
            "unit": "iter/sec",
            "range": "stddev: 0.00031736017995078066",
            "extra": "mean: 45.8112243292431 usec\nrounds: 10852"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 23044.83843130028,
            "unit": "iter/sec",
            "range": "stddev: 0.0003530479572814663",
            "extra": "mean: 43.39366504916634 usec\nrounds: 6340"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 65958.01415969367,
            "unit": "iter/sec",
            "range": "stddev: 0.00029799885505102396",
            "extra": "mean: 15.161159909679188 usec\nrounds: 9837"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 75833.3561068685,
            "unit": "iter/sec",
            "range": "stddev: 0.0002512614620933709",
            "extra": "mean: 13.186809226677843 usec\nrounds: 9821"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 60292.387684059024,
            "unit": "iter/sec",
            "range": "stddev: 0.00033852794501852576",
            "extra": "mean: 16.585841735778438 usec\nrounds: 5327"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 68181.6624835488,
            "unit": "iter/sec",
            "range": "stddev: 0.0002533698536301684",
            "extra": "mean: 14.666700159170876 usec\nrounds: 5654"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 67531.4867371251,
            "unit": "iter/sec",
            "range": "stddev: 0.00020543184282180904",
            "extra": "mean: 14.807907367605086 usec\nrounds: 8810"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 65614.39601489823,
            "unit": "iter/sec",
            "range": "stddev: 0.000249477455245589",
            "extra": "mean: 15.240557876551096 usec\nrounds: 8520"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 43236.26666789106,
            "unit": "iter/sec",
            "range": "stddev: 0.0002637679591485104",
            "extra": "mean: 23.12873143468326 usec\nrounds: 6595"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 42303.036135782786,
            "unit": "iter/sec",
            "range": "stddev: 0.00021969214151750823",
            "extra": "mean: 23.638965222028876 usec\nrounds: 7457"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 40503.248924424326,
            "unit": "iter/sec",
            "range": "stddev: 0.0002700654765516291",
            "extra": "mean: 24.689377434040324 usec\nrounds: 7576"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f48ae1455198ee0a30766e6aaa48815450b230ac",
          "message": "Merge pull request #79 from amsdal/feature/update-actions\n\nUpdate actions",
          "timestamp": "2025-02-06T20:52:14+02:00",
          "tree_id": "461db6a0f1ae82bc5de3fcf4003d13f7e4adc7a1",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f48ae1455198ee0a30766e6aaa48815450b230ac"
        },
        "date": 1738867986416,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47532.81732201836,
            "unit": "iter/sec",
            "range": "stddev: 0.00019672210391166357",
            "extra": "mean: 21.038096547598826 usec\nrounds: 3788"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2681.7111679349805,
            "unit": "iter/sec",
            "range": "stddev: 0.00012879502514592865",
            "extra": "mean: 372.8962357903883 usec\nrounds: 2356"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 322.85758060630474,
            "unit": "iter/sec",
            "range": "stddev: 0.000625706714685255",
            "extra": "mean: 3.0973409331819544 msec\nrounds: 318"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 33.36882459919982,
            "unit": "iter/sec",
            "range": "stddev: 0.0005732865902682899",
            "extra": "mean: 29.968091834555654 msec\nrounds: 34"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15866.884287310584,
            "unit": "iter/sec",
            "range": "stddev: 0.00032688087939847975",
            "extra": "mean: 63.02434566815 usec\nrounds: 5720"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 24529.7474597877,
            "unit": "iter/sec",
            "range": "stddev: 0.00041045418375023615",
            "extra": "mean: 40.7668281803279 usec\nrounds: 6770"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 36014.93223103947,
            "unit": "iter/sec",
            "range": "stddev: 0.000434751218049381",
            "extra": "mean: 27.766260771640436 usec\nrounds: 4254"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41037.99144301396,
            "unit": "iter/sec",
            "range": "stddev: 0.0002551511293101794",
            "extra": "mean: 24.367664323645485 usec\nrounds: 5452"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23395.530559738247,
            "unit": "iter/sec",
            "range": "stddev: 0.00019182973461189155",
            "extra": "mean: 42.74320676107754 usec\nrounds: 11061"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 43124.95087764244,
            "unit": "iter/sec",
            "range": "stddev: 0.0002486528964863043",
            "extra": "mean: 23.18843221032947 usec\nrounds: 17443"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23772.3450826954,
            "unit": "iter/sec",
            "range": "stddev: 0.0003893953557350842",
            "extra": "mean: 42.06568584299788 usec\nrounds: 9262"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19638.531351557584,
            "unit": "iter/sec",
            "range": "stddev: 0.00024225860409401705",
            "extra": "mean: 50.920304685649896 usec\nrounds: 10363"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22030.532299525472,
            "unit": "iter/sec",
            "range": "stddev: 0.0002888288156258476",
            "extra": "mean: 45.39154961868713 usec\nrounds: 10754"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35173.324846133655,
            "unit": "iter/sec",
            "range": "stddev: 0.00030104179547273867",
            "extra": "mean: 28.43063612480532 usec\nrounds: 7456"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22304.13081242127,
            "unit": "iter/sec",
            "range": "stddev: 0.0002555054562477012",
            "extra": "mean: 44.83474421890924 usec\nrounds: 7738"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 23583.174400841497,
            "unit": "iter/sec",
            "range": "stddev: 0.00031610410907276763",
            "extra": "mean: 42.40311261762615 usec\nrounds: 6202"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 68739.23091673823,
            "unit": "iter/sec",
            "range": "stddev: 0.0003080726411774851",
            "extra": "mean: 14.547733320020267 usec\nrounds: 7106"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 68221.33455084501,
            "unit": "iter/sec",
            "range": "stddev: 0.0002688548016043082",
            "extra": "mean: 14.658171180376208 usec\nrounds: 4953"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 73750.50292129078,
            "unit": "iter/sec",
            "range": "stddev: 0.0001804799740261605",
            "extra": "mean: 13.55922956982729 usec\nrounds: 9411"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 66391.82081018313,
            "unit": "iter/sec",
            "range": "stddev: 0.00026813746982853187",
            "extra": "mean: 15.06209632145863 usec\nrounds: 8929"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 66246.92750315575,
            "unit": "iter/sec",
            "range": "stddev: 0.0002459478246629954",
            "extra": "mean: 15.095039689989605 usec\nrounds: 9165"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 67111.83766105112,
            "unit": "iter/sec",
            "range": "stddev: 0.00024069300626081855",
            "extra": "mean: 14.90050093771099 usec\nrounds: 8452"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 40829.936533433014,
            "unit": "iter/sec",
            "range": "stddev: 0.00028268572333783773",
            "extra": "mean: 24.491833318946362 usec\nrounds: 7196"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 40702.853196505304,
            "unit": "iter/sec",
            "range": "stddev: 0.0002702302639460505",
            "extra": "mean: 24.568302255672307 usec\nrounds: 7458"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 43566.329917007,
            "unit": "iter/sec",
            "range": "stddev: 0.00025779453725466317",
            "extra": "mean: 22.953505652300304 usec\nrounds: 7682"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af79b2b8e5c891c2fc1e8c6073d3ccab02d6a580",
          "message": "Merge pull request #80 from amsdal/bugfix/connections-release\n\nFix connections release",
          "timestamp": "2025-02-06T21:01:27+02:00",
          "tree_id": "14c134beb9977d931701cfa1149a7037fb54d479",
          "url": "https://github.com/amsdal/amsdal-glue/commit/af79b2b8e5c891c2fc1e8c6073d3ccab02d6a580"
        },
        "date": 1738868541260,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 25908.590190324543,
            "unit": "iter/sec",
            "range": "stddev: 0.00025986150732209363",
            "extra": "mean: 38.59723715779201 usec\nrounds: 3217"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2572.237939911964,
            "unit": "iter/sec",
            "range": "stddev: 0.00013988184731321846",
            "extra": "mean: 388.76652291126123 usec\nrounds: 1188"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 305.2154033693973,
            "unit": "iter/sec",
            "range": "stddev: 0.0008612387211168051",
            "extra": "mean: 3.2763746159616858 msec\nrounds: 320"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 33.24750442372537,
            "unit": "iter/sec",
            "range": "stddev: 0.000509308214931883",
            "extra": "mean: 30.07744543035241 msec\nrounds: 34"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15649.723523057126,
            "unit": "iter/sec",
            "range": "stddev: 0.0003332449944575736",
            "extra": "mean: 63.898892432615526 usec\nrounds: 5987"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 23729.7234307839,
            "unit": "iter/sec",
            "range": "stddev: 0.00043714817167027435",
            "extra": "mean: 42.14124125453263 usec\nrounds: 6581"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 36523.41868160026,
            "unit": "iter/sec",
            "range": "stddev: 0.00040215432224088784",
            "extra": "mean: 27.379693251546005 usec\nrounds: 4694"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 43408.267664969215,
            "unit": "iter/sec",
            "range": "stddev: 0.00017950185526107026",
            "extra": "mean: 23.03708610806893 usec\nrounds: 15861"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21774.125315298505,
            "unit": "iter/sec",
            "range": "stddev: 0.00033511004039555144",
            "extra": "mean: 45.926069842970904 usec\nrounds: 11097"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 43601.05513901753,
            "unit": "iter/sec",
            "range": "stddev: 0.00023074712619391253",
            "extra": "mean: 22.9352247740703 usec\nrounds: 17158"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24457.54659680107,
            "unit": "iter/sec",
            "range": "stddev: 0.0003315054768941675",
            "extra": "mean: 40.887175499884165 usec\nrounds: 11716"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19139.33724066345,
            "unit": "iter/sec",
            "range": "stddev: 0.00027840864395922097",
            "extra": "mean: 52.248413172604494 usec\nrounds: 10246"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22061.95243498652,
            "unit": "iter/sec",
            "range": "stddev: 0.00029124417029380496",
            "extra": "mean: 45.32690399668206 usec\nrounds: 10961"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 36475.19380587847,
            "unit": "iter/sec",
            "range": "stddev: 0.0002511330091064535",
            "extra": "mean: 27.415892711139932 usec\nrounds: 15737"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21852.476283294374,
            "unit": "iter/sec",
            "range": "stddev: 0.00032024277522177836",
            "extra": "mean: 45.76140420133863 usec\nrounds: 11087"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22415.350611859667,
            "unit": "iter/sec",
            "range": "stddev: 0.0003825132300918655",
            "extra": "mean: 44.612284559622864 usec\nrounds: 5937"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 72278.36155051114,
            "unit": "iter/sec",
            "range": "stddev: 0.0002665313979737241",
            "extra": "mean: 13.835399399599813 usec\nrounds: 9841"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 68706.87375707892,
            "unit": "iter/sec",
            "range": "stddev: 0.0002610371633894993",
            "extra": "mean: 14.554584502499928 usec\nrounds: 10083"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 64609.596631315966,
            "unit": "iter/sec",
            "range": "stddev: 0.0002938965130476068",
            "extra": "mean: 15.477576894750413 usec\nrounds: 7849"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 71939.17012596932,
            "unit": "iter/sec",
            "range": "stddev: 0.00023047490178493702",
            "extra": "mean: 13.900632968783858 usec\nrounds: 8932"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 65689.16750598195,
            "unit": "iter/sec",
            "range": "stddev: 0.00024717181930364383",
            "extra": "mean: 15.22321012682853 usec\nrounds: 8490"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 59271.922176070686,
            "unit": "iter/sec",
            "range": "stddev: 0.0002703870650471432",
            "extra": "mean: 16.87139480696175 usec\nrounds: 7916"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 40976.04232166876,
            "unit": "iter/sec",
            "range": "stddev: 0.0003256451187960891",
            "extra": "mean: 24.40450427471334 usec\nrounds: 6777"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 47038.177050459126,
            "unit": "iter/sec",
            "range": "stddev: 0.0000072213245780873255",
            "extra": "mean: 21.2593272678759 usec\nrounds: 4508"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38884.74517817205,
            "unit": "iter/sec",
            "range": "stddev: 0.00033469473136253164",
            "extra": "mean: 25.71702592926724 usec\nrounds: 7723"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d9ce0db4673b4536e5df1f62d7f2d78a2e6ec853",
          "message": "Merge pull request #81 from amsdal/feature/disable-sqlite-locking\n\nDisable SQLite locking",
          "timestamp": "2025-02-13T20:14:05+02:00",
          "tree_id": "fccccd1b1ea32e7f9cb287819eeff317329fd3b0",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d9ce0db4673b4536e5df1f62d7f2d78a2e6ec853"
        },
        "date": 1739470494232,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 21963.796167935576,
            "unit": "iter/sec",
            "range": "stddev: 0.0003674145188797652",
            "extra": "mean: 45.52947005854463 usec\nrounds: 2332"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 1914.7204199507812,
            "unit": "iter/sec",
            "range": "stddev: 0.00018689660228936325",
            "extra": "mean: 522.2694601155952 usec\nrounds: 1116"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 298.1405140766099,
            "unit": "iter/sec",
            "range": "stddev: 0.0005296111812709734",
            "extra": "mean: 3.354123149271289 msec\nrounds: 292"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 29.784799925037433,
            "unit": "iter/sec",
            "range": "stddev: 0.0009731990387038498",
            "extra": "mean: 33.574172145416654 msec\nrounds: 31"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14164.284254971819,
            "unit": "iter/sec",
            "range": "stddev: 0.00040828518219174616",
            "extra": "mean: 70.60010813105427 usec\nrounds: 4604"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20241.471036054085,
            "unit": "iter/sec",
            "range": "stddev: 0.0006445617818300935",
            "extra": "mean: 49.40352399382442 usec\nrounds: 5740"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 33277.74655857695,
            "unit": "iter/sec",
            "range": "stddev: 0.0004987554295406496",
            "extra": "mean: 30.050111663653546 usec\nrounds: 5769"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39511.461371048994,
            "unit": "iter/sec",
            "range": "stddev: 0.00025353524839888397",
            "extra": "mean: 25.309111971563887 usec\nrounds: 10428"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 19415.480336951434,
            "unit": "iter/sec",
            "range": "stddev: 0.00039665001261453644",
            "extra": "mean: 51.50529282022478 usec\nrounds: 9257"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38699.50168587716,
            "unit": "iter/sec",
            "range": "stddev: 0.0003144733578053469",
            "extra": "mean: 25.840126007744846 usec\nrounds: 16528"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21140.414523408053,
            "unit": "iter/sec",
            "range": "stddev: 0.0005042506656932873",
            "extra": "mean: 47.30276215221487 usec\nrounds: 8630"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 16530.317356352964,
            "unit": "iter/sec",
            "range": "stddev: 0.0004597239369523802",
            "extra": "mean: 60.494906325296775 usec\nrounds: 5262"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 19965.438150615537,
            "unit": "iter/sec",
            "range": "stddev: 0.0003351884020341267",
            "extra": "mean: 50.08655419711738 usec\nrounds: 9693"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 31469.685570800455,
            "unit": "iter/sec",
            "range": "stddev: 0.0003541778543668939",
            "extra": "mean: 31.776612376701426 usec\nrounds: 13168"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19062.942984464007,
            "unit": "iter/sec",
            "range": "stddev: 0.0004737885770342732",
            "extra": "mean: 52.45779735138398 usec\nrounds: 6488"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 19405.11932251415,
            "unit": "iter/sec",
            "range": "stddev: 0.0005033189544305093",
            "extra": "mean: 51.53279314494 usec\nrounds: 4475"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 61133.05691459353,
            "unit": "iter/sec",
            "range": "stddev: 0.0003405779203363839",
            "extra": "mean: 16.357762076204676 usec\nrounds: 8579"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 64115.35456904825,
            "unit": "iter/sec",
            "range": "stddev: 0.00030866637462937177",
            "extra": "mean: 15.596887933031116 usec\nrounds: 8965"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 57962.243064564704,
            "unit": "iter/sec",
            "range": "stddev: 0.00033622880716316285",
            "extra": "mean: 17.25261044307913 usec\nrounds: 7238"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 55483.279893423605,
            "unit": "iter/sec",
            "range": "stddev: 0.00033483004683105465",
            "extra": "mean: 18.023447819250666 usec\nrounds: 8340"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 54308.47554066193,
            "unit": "iter/sec",
            "range": "stddev: 0.0003761950558144452",
            "extra": "mean: 18.413332174114856 usec\nrounds: 7254"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 56133.03589214775,
            "unit": "iter/sec",
            "range": "stddev: 0.0003305490312337868",
            "extra": "mean: 17.814821238626187 usec\nrounds: 7828"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36732.873991031505,
            "unit": "iter/sec",
            "range": "stddev: 0.0003925960440679351",
            "extra": "mean: 27.22357091482018 usec\nrounds: 6033"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 42255.52641550911,
            "unit": "iter/sec",
            "range": "stddev: 0.000008304057173541984",
            "extra": "mean: 23.66554353545974 usec\nrounds: 2401"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 35658.68086193157,
            "unit": "iter/sec",
            "range": "stddev: 0.0004189320723605436",
            "extra": "mean: 28.04366218346507 usec\nrounds: 6651"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d393a60e4e7e54940dbc2ab7d173bc4415610fb8",
          "message": "Merge pull request #82 from amsdal/feature/python-classes\n\nChange builder helpers and conditions",
          "timestamp": "2025-02-24T03:06:56+02:00",
          "tree_id": "b6794212592cedf3b69f37122909888e17afd37f",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d393a60e4e7e54940dbc2ab7d173bc4415610fb8"
        },
        "date": 1740359239461,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 21749.041045671787,
            "unit": "iter/sec",
            "range": "stddev: 0.000040580620718611996",
            "extra": "mean: 45.97903870336421 usec\nrounds: 616"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 1436.4842677854494,
            "unit": "iter/sec",
            "range": "stddev: 0.0007859594521359893",
            "extra": "mean: 696.1440667510033 usec\nrounds: 764"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 152.59456070028273,
            "unit": "iter/sec",
            "range": "stddev: 0.0021850702693115513",
            "extra": "mean: 6.553313534970235 msec\nrounds: 99"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 19.140433651143432,
            "unit": "iter/sec",
            "range": "stddev: 0.0044435072885481595",
            "extra": "mean: 52.24542025672762 msec\nrounds: 19"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12332.745820492146,
            "unit": "iter/sec",
            "range": "stddev: 0.0003687705622009495",
            "extra": "mean: 81.08494365775346 usec\nrounds: 4917"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 16830.62644983962,
            "unit": "iter/sec",
            "range": "stddev: 0.0007110567122790738",
            "extra": "mean: 59.41549490034158 usec\nrounds: 4657"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29918.579244064244,
            "unit": "iter/sec",
            "range": "stddev: 0.0004603594578873208",
            "extra": "mean: 33.42404703921216 usec\nrounds: 5494"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 32597.365650517582,
            "unit": "iter/sec",
            "range": "stddev: 0.000319910148624297",
            "extra": "mean: 30.67732560726489 usec\nrounds: 10380"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 13645.135845505823,
            "unit": "iter/sec",
            "range": "stddev: 0.000507741545040925",
            "extra": "mean: 73.28618866988862 usec\nrounds: 6275"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 30000.500103810085,
            "unit": "iter/sec",
            "range": "stddev: 0.00032415118888809414",
            "extra": "mean: 33.33277767169619 usec\nrounds: 11822"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 16346.463250788958,
            "unit": "iter/sec",
            "range": "stddev: 0.0004956816756577379",
            "extra": "mean: 61.175312644570695 usec\nrounds: 6389"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 12353.303904579172,
            "unit": "iter/sec",
            "range": "stddev: 0.00034154949965308737",
            "extra": "mean: 80.95000396042357 usec\nrounds: 6809"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 14257.08976082045,
            "unit": "iter/sec",
            "range": "stddev: 0.0004236818841946133",
            "extra": "mean: 70.14054177789319 usec\nrounds: 7311"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23776.177697880517,
            "unit": "iter/sec",
            "range": "stddev: 0.0003433739121365318",
            "extra": "mean: 42.05890503960791 usec\nrounds: 11159"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 13017.569614885788,
            "unit": "iter/sec",
            "range": "stddev: 0.000577064503517306",
            "extra": "mean: 76.81925502103594 usec\nrounds: 4340"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17045.911193641947,
            "unit": "iter/sec",
            "range": "stddev: 0.0004181971418129748",
            "extra": "mean: 58.66509502718728 usec\nrounds: 4111"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 63592.233446149716,
            "unit": "iter/sec",
            "range": "stddev: 0.00038797285899477553",
            "extra": "mean: 15.725190731770823 usec\nrounds: 8604"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 57012.76846646459,
            "unit": "iter/sec",
            "range": "stddev: 0.00040462443638427796",
            "extra": "mean: 17.53993056113752 usec\nrounds: 8495"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 53707.221640433556,
            "unit": "iter/sec",
            "range": "stddev: 0.00045096170289106197",
            "extra": "mean: 18.619469960575074 usec\nrounds: 7148"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 62427.103474260744,
            "unit": "iter/sec",
            "range": "stddev: 0.00037263009184265066",
            "extra": "mean: 16.018683301753843 usec\nrounds: 7682"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 53579.83935413687,
            "unit": "iter/sec",
            "range": "stddev: 0.0004251278826747596",
            "extra": "mean: 18.663736436208453 usec\nrounds: 6976"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 53795.69438144269,
            "unit": "iter/sec",
            "range": "stddev: 0.0004110711499040469",
            "extra": "mean: 18.58884826189657 usec\nrounds: 6997"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35896.97341919974,
            "unit": "iter/sec",
            "range": "stddev: 0.00043189203067652514",
            "extra": "mean: 27.857501754316235 usec\nrounds: 5900"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34029.98527646279,
            "unit": "iter/sec",
            "range": "stddev: 0.00040552132191965434",
            "extra": "mean: 29.385848741217675 usec\nrounds: 5989"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 35857.125727681494,
            "unit": "iter/sec",
            "range": "stddev: 0.00042018915992287075",
            "extra": "mean: 27.888459537848732 usec\nrounds: 5912"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f106d9f30ccbe635789537fbdebdd4152b1cca6e",
          "message": "Merge pull request #83 from amsdal/bugfix/any-in-postgresql\n\nFixed ANY in postgresql",
          "timestamp": "2025-02-25T23:50:00+02:00",
          "tree_id": "2d4a1b12386764b99d7701cfc8d5403c55309598",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f106d9f30ccbe635789537fbdebdd4152b1cca6e"
        },
        "date": 1740520224023,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 23603.832790903263,
            "unit": "iter/sec",
            "range": "stddev: 0.00047162321500435585",
            "extra": "mean: 42.36600084649779 usec\nrounds: 857"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 1945.0913761259878,
            "unit": "iter/sec",
            "range": "stddev: 0.0000273809219068959",
            "extra": "mean: 514.1146643669185 usec\nrounds: 1466"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 163.54777215394247,
            "unit": "iter/sec",
            "range": "stddev: 0.0027977242052098597",
            "extra": "mean: 6.114421412348747 msec\nrounds: 192"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.98913937459572,
            "unit": "iter/sec",
            "range": "stddev: 0.004711289311726604",
            "extra": "mean: 52.66168098896742 msec\nrounds: 20"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12055.751701373847,
            "unit": "iter/sec",
            "range": "stddev: 0.0003905619969665665",
            "extra": "mean: 82.94795917918931 usec\nrounds: 4762"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17640.908225114184,
            "unit": "iter/sec",
            "range": "stddev: 0.0006178064676496536",
            "extra": "mean: 56.686423807611376 usec\nrounds: 5797"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 28934.631692033898,
            "unit": "iter/sec",
            "range": "stddev: 0.0005564218196773235",
            "extra": "mean: 34.56066110132357 usec\nrounds: 5394"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 30241.21224845672,
            "unit": "iter/sec",
            "range": "stddev: 0.0003688089671529852",
            "extra": "mean: 33.06745747439514 usec\nrounds: 9807"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 13745.730650623158,
            "unit": "iter/sec",
            "range": "stddev: 0.0004873685026081626",
            "extra": "mean: 72.74986142367523 usec\nrounds: 7460"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31284.202346066286,
            "unit": "iter/sec",
            "range": "stddev: 0.0003169939689649186",
            "extra": "mean: 31.96501508774256 usec\nrounds: 11555"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 15671.91023791262,
            "unit": "iter/sec",
            "range": "stddev: 0.0005476246274145088",
            "extra": "mean: 63.808430805126434 usec\nrounds: 7165"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 12175.885415383644,
            "unit": "iter/sec",
            "range": "stddev: 0.0004338645432692989",
            "extra": "mean: 82.12955081989752 usec\nrounds: 6516"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 14678.16934558782,
            "unit": "iter/sec",
            "range": "stddev: 0.0003819494715263857",
            "extra": "mean: 68.12838688910445 usec\nrounds: 6957"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23465.127221680123,
            "unit": "iter/sec",
            "range": "stddev: 0.0003300290101798601",
            "extra": "mean: 42.61643205906297 usec\nrounds: 9848"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 13728.648054533054,
            "unit": "iter/sec",
            "range": "stddev: 0.00043645755993268134",
            "extra": "mean: 72.84038428458442 usec\nrounds: 6732"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15207.31457323192,
            "unit": "iter/sec",
            "range": "stddev: 0.0005768537787532097",
            "extra": "mean: 65.7578295750001 usec\nrounds: 4374"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60700.26470312495,
            "unit": "iter/sec",
            "range": "stddev: 0.0004468433079705268",
            "extra": "mean: 16.474392737673156 usec\nrounds: 8466"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 59744.6047088178,
            "unit": "iter/sec",
            "range": "stddev: 0.0004323764527770024",
            "extra": "mean: 16.73791306970365 usec\nrounds: 6913"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 55718.145386283875,
            "unit": "iter/sec",
            "range": "stddev: 0.00040675947701884833",
            "extra": "mean: 17.94747461652178 usec\nrounds: 7347"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 50468.89419907531,
            "unit": "iter/sec",
            "range": "stddev: 0.0005128732201413622",
            "extra": "mean: 19.814184873072215 usec\nrounds: 4188"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 55891.434703135536,
            "unit": "iter/sec",
            "range": "stddev: 0.0003505853792108819",
            "extra": "mean: 17.891829138247182 usec\nrounds: 7157"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 53473.904429126764,
            "unit": "iter/sec",
            "range": "stddev: 0.00041213348152289997",
            "extra": "mean: 18.700710387164264 usec\nrounds: 7408"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 33499.397160587716,
            "unit": "iter/sec",
            "range": "stddev: 0.0005505119152943769",
            "extra": "mean: 29.851283448661796 usec\nrounds: 5179"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 32772.5472842953,
            "unit": "iter/sec",
            "range": "stddev: 0.0004718239157501535",
            "extra": "mean: 30.51334372409931 usec\nrounds: 5005"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36384.40299651801,
            "unit": "iter/sec",
            "range": "stddev: 0.0003956718691582461",
            "extra": "mean: 27.484304197479894 usec\nrounds: 6543"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd814b8cd227ca95f016a91261c0d0200c288f72",
          "message": "Merge pull request #99 from amsdal/feature/uv-installer\n\nUse UV as installer. Updated GitHub actions.",
          "timestamp": "2025-06-16T19:00:45+03:00",
          "tree_id": "ee45ccb99363a3095b6a4c8c12cbdfb410ab8cf3",
          "url": "https://github.com/amsdal/amsdal-glue/commit/bd814b8cd227ca95f016a91261c0d0200c288f72"
        },
        "date": 1750089703809,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47534.199258252775,
            "unit": "iter/sec",
            "range": "stddev: 0.000013081080240377823",
            "extra": "mean: 21.037484918321883 usec\nrounds: 875"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2082.5588368108774,
            "unit": "iter/sec",
            "range": "stddev: 0.001081477351453081",
            "extra": "mean: 480.1785103614879 usec\nrounds: 1709"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 229.74778209737264,
            "unit": "iter/sec",
            "range": "stddev: 0.0001624268717321115",
            "extra": "mean: 4.352599145336584 msec\nrounds: 220"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.715078654812064,
            "unit": "iter/sec",
            "range": "stddev: 0.01209575874305131",
            "extra": "mean: 48.27401414513588 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10447.882691525772,
            "unit": "iter/sec",
            "range": "stddev: 0.0012604639799531443",
            "extra": "mean: 95.71317266139438 usec\nrounds: 5203"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 18105.782141283067,
            "unit": "iter/sec",
            "range": "stddev: 0.0011477691860438198",
            "extra": "mean: 55.230974955779224 usec\nrounds: 5494"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 25674.280694520807,
            "unit": "iter/sec",
            "range": "stddev: 0.0010918256868084305",
            "extra": "mean: 38.94948457946134 usec\nrounds: 3911"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34953.61722681965,
            "unit": "iter/sec",
            "range": "stddev: 0.0006362715801936179",
            "extra": "mean: 28.609342303854813 usec\nrounds: 8272"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 15949.819548829657,
            "unit": "iter/sec",
            "range": "stddev: 0.0007841319877191853",
            "extra": "mean: 62.696634086582904 usec\nrounds: 6829"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 32093.031296081324,
            "unit": "iter/sec",
            "range": "stddev: 0.0006693854827709044",
            "extra": "mean: 31.159412483485273 usec\nrounds: 13425"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 16564.115326982654,
            "unit": "iter/sec",
            "range": "stddev: 0.0010454300750903534",
            "extra": "mean: 60.37147051077442 usec\nrounds: 7724"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 16210.627791582534,
            "unit": "iter/sec",
            "range": "stddev: 0.00001117084762564144",
            "extra": "mean: 61.68792552989564 usec\nrounds: 4474"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16812.418391115494,
            "unit": "iter/sec",
            "range": "stddev: 0.0008343763299384015",
            "extra": "mean: 59.47984262207328 usec\nrounds: 7181"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 25138.135263104607,
            "unit": "iter/sec",
            "range": "stddev: 0.0007267893450034235",
            "extra": "mean: 39.78019807490279 usec\nrounds: 11672"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15785.764111590237,
            "unit": "iter/sec",
            "range": "stddev: 0.0008394369146921975",
            "extra": "mean: 63.34821633789518 usec\nrounds: 7630"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15675.814919050186,
            "unit": "iter/sec",
            "range": "stddev: 0.0011132723951393457",
            "extra": "mean: 63.79253679403552 usec\nrounds: 3240"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 44642.75642595974,
            "unit": "iter/sec",
            "range": "stddev: 0.0008139850490820042",
            "extra": "mean: 22.40005053582445 usec\nrounds: 8473"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 57168.603478277364,
            "unit": "iter/sec",
            "range": "stddev: 0.000738401223456071",
            "extra": "mean: 17.492118735766827 usec\nrounds: 9139"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 50220.778330145906,
            "unit": "iter/sec",
            "range": "stddev: 0.0007862151643865434",
            "extra": "mean: 19.912076898253336 usec\nrounds: 8116"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 41278.57784604728,
            "unit": "iter/sec",
            "range": "stddev: 0.0009054842334063783",
            "extra": "mean: 24.22564080888647 usec\nrounds: 8406"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 48698.00296937938,
            "unit": "iter/sec",
            "range": "stddev: 0.0007863852413605206",
            "extra": "mean: 20.53472296654107 usec\nrounds: 8126"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 47154.38179051619,
            "unit": "iter/sec",
            "range": "stddev: 0.0007501429703013841",
            "extra": "mean: 21.206936917177917 usec\nrounds: 7880"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 36532.58896476427,
            "unit": "iter/sec",
            "range": "stddev: 0.0008377975128362728",
            "extra": "mean: 27.372820496365623 usec\nrounds: 6160"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34676.362269648555,
            "unit": "iter/sec",
            "range": "stddev: 0.0008599395533621481",
            "extra": "mean: 28.838088384930664 usec\nrounds: 5816"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38404.48620357846,
            "unit": "iter/sec",
            "range": "stddev: 0.000771227622719278",
            "extra": "mean: 26.038624620548152 usec\nrounds: 7334"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c82712c82bcde087a1e2d3f701b40289625478db",
          "message": "Merge pull request #100 from amsdal/feature/postgres-c-dep\n\nAdjusted extra dep: [postgres-c]",
          "timestamp": "2025-06-16T19:15:57+03:00",
          "tree_id": "30cb477fb674a50fa0fa40156fe0df39ccb38771",
          "url": "https://github.com/amsdal/amsdal-glue/commit/c82712c82bcde087a1e2d3f701b40289625478db"
        },
        "date": 1750090616281,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48115.39350662115,
            "unit": "iter/sec",
            "range": "stddev: 0.000014256448135783263",
            "extra": "mean: 20.7833694608024 usec\nrounds: 890"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2091.1631550388597,
            "unit": "iter/sec",
            "range": "stddev: 0.0010351185188109966",
            "extra": "mean: 478.20276365830347 usec\nrounds: 1716"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 229.9872178805891,
            "unit": "iter/sec",
            "range": "stddev: 0.00012518337925777588",
            "extra": "mean: 4.348067728351785 msec\nrounds: 219"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.576423591658987,
            "unit": "iter/sec",
            "range": "stddev: 0.011531061067993918",
            "extra": "mean: 48.59931054322616 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10256.110099953117,
            "unit": "iter/sec",
            "range": "stddev: 0.0013347394473935687",
            "extra": "mean: 97.5028534458275 usec\nrounds: 4894"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 18443.840378287157,
            "unit": "iter/sec",
            "range": "stddev: 0.0011132788101221103",
            "extra": "mean: 54.21864316160754 usec\nrounds: 6096"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 30063.16685024552,
            "unit": "iter/sec",
            "range": "stddev: 0.0009082827808562364",
            "extra": "mean: 33.26329541333178 usec\nrounds: 5828"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 28121.91008279733,
            "unit": "iter/sec",
            "range": "stddev: 0.0009049667736377425",
            "extra": "mean: 35.55946225045779 usec\nrounds: 8141"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 18858.266128064046,
            "unit": "iter/sec",
            "range": "stddev: 0.000010626774980056104",
            "extra": "mean: 53.027144341326476 usec\nrounds: 4288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 30750.98476241176,
            "unit": "iter/sec",
            "range": "stddev: 0.0007751339272808974",
            "extra": "mean: 32.51928377989191 usec\nrounds: 13149"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 16747.899441090147,
            "unit": "iter/sec",
            "range": "stddev: 0.0010624068487433418",
            "extra": "mean: 59.708980431692176 usec\nrounds: 7849"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14289.493184229006,
            "unit": "iter/sec",
            "range": "stddev: 0.0008102813811019836",
            "extra": "mean: 69.98148829404795 usec\nrounds: 7271"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17148.158767866742,
            "unit": "iter/sec",
            "range": "stddev: 0.0007699329159764242",
            "extra": "mean: 58.31529865899425 usec\nrounds: 7372"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23955.881326974522,
            "unit": "iter/sec",
            "range": "stddev: 0.0008299813632751385",
            "extra": "mean: 41.743402647181746 usec\nrounds: 11282"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15548.009478644964,
            "unit": "iter/sec",
            "range": "stddev: 0.000949120373412994",
            "extra": "mean: 64.31691473905325 usec\nrounds: 7073"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16923.69878856886,
            "unit": "iter/sec",
            "range": "stddev: 0.0010141230599230197",
            "extra": "mean: 59.08873778085979 usec\nrounds: 4197"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 59662.716681925456,
            "unit": "iter/sec",
            "range": "stddev: 0.0006765019077972321",
            "extra": "mean: 16.760886121415005 usec\nrounds: 9324"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 40765.036720091004,
            "unit": "iter/sec",
            "range": "stddev: 0.000963822072116689",
            "extra": "mean: 24.530825444029368 usec\nrounds: 8503"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 49603.13448306697,
            "unit": "iter/sec",
            "range": "stddev: 0.0008243945628387164",
            "extra": "mean: 20.160016305852004 usec\nrounds: 8675"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 53274.45138875423,
            "unit": "iter/sec",
            "range": "stddev: 0.0007686957140947589",
            "extra": "mean: 18.770723563210474 usec\nrounds: 8771"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 37477.73485911374,
            "unit": "iter/sec",
            "range": "stddev: 0.0010085826551413618",
            "extra": "mean: 26.682509061959024 usec\nrounds: 4478"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 84055.17154137653,
            "unit": "iter/sec",
            "range": "stddev: 0.000007611248431873121",
            "extra": "mean: 11.89694794100498 usec\nrounds: 2147"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 37635.518133140125,
            "unit": "iter/sec",
            "range": "stddev: 0.0007750482422304348",
            "extra": "mean: 26.57064522035756 usec\nrounds: 6430"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37307.88791556202,
            "unit": "iter/sec",
            "range": "stddev: 0.0007690766587604287",
            "extra": "mean: 26.80398317544199 usec\nrounds: 6827"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 38765.59495353937,
            "unit": "iter/sec",
            "range": "stddev: 0.0007471163215066013",
            "extra": "mean: 25.796069973864753 usec\nrounds: 6923"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "26d64d04730d73e2f03c855b8bf951b3fc3fb73c",
          "message": "Merge pull request #101 from amsdal/feature/uv-version-update\n\nUpdate package manager to uv",
          "timestamp": "2025-06-17T16:10:22+03:00",
          "tree_id": "1e49d60d9a6407fd05cbea7ad1a880f9bc0dc52e",
          "url": "https://github.com/amsdal/amsdal-glue/commit/26d64d04730d73e2f03c855b8bf951b3fc3fb73c"
        },
        "date": 1750165847250,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48900.587931014765,
            "unit": "iter/sec",
            "range": "stddev: 0.000012200873761297189",
            "extra": "mean: 20.449651881705883 usec\nrounds: 860"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2095.5624014105874,
            "unit": "iter/sec",
            "range": "stddev: 0.0010129236380334165",
            "extra": "mean: 477.1988652434637 usec\nrounds: 1758"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 230.14662960384263,
            "unit": "iter/sec",
            "range": "stddev: 0.00016885478676874848",
            "extra": "mean: 4.345056026765745 msec\nrounds: 219"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.725449374418044,
            "unit": "iter/sec",
            "range": "stddev: 0.011743943908535885",
            "extra": "mean: 48.24985851618377 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10852.160657458324,
            "unit": "iter/sec",
            "range": "stddev: 0.0012004615013663444",
            "extra": "mean: 92.14754845273451 usec\nrounds: 5420"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 15266.848433820689,
            "unit": "iter/sec",
            "range": "stddev: 0.0014818374804366",
            "extra": "mean: 65.50140353687519 usec\nrounds: 6186"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 45614.7211333409,
            "unit": "iter/sec",
            "range": "stddev: 0.000009605787161776425",
            "extra": "mean: 21.922747199896303 usec\nrounds: 5694"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 27861.023516889098,
            "unit": "iter/sec",
            "range": "stddev: 0.0010577714171305828",
            "extra": "mean: 35.892435875294 usec\nrounds: 10288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16076.646587361625,
            "unit": "iter/sec",
            "range": "stddev: 0.0008338083791491417",
            "extra": "mean: 62.202026682985775 usec\nrounds: 7062"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31280.199182111905,
            "unit": "iter/sec",
            "range": "stddev: 0.0007398158223603945",
            "extra": "mean: 31.96910589277406 usec\nrounds: 12857"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 15915.490164373197,
            "unit": "iter/sec",
            "range": "stddev: 0.0012524485036258216",
            "extra": "mean: 62.831869434879145 usec\nrounds: 4202"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14309.687703462732,
            "unit": "iter/sec",
            "range": "stddev: 0.0007129011597286128",
            "extra": "mean: 69.88272705336642 usec\nrounds: 7046"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17190.885136548874,
            "unit": "iter/sec",
            "range": "stddev: 0.0007594824025823944",
            "extra": "mean: 58.17036133142084 usec\nrounds: 7422"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 24545.5661920283,
            "unit": "iter/sec",
            "range": "stddev: 0.0008246134608924866",
            "extra": "mean: 40.74055542971225 usec\nrounds: 11280"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15773.305686623806,
            "unit": "iter/sec",
            "range": "stddev: 0.0008918272898886488",
            "extra": "mean: 63.39825144250056 usec\nrounds: 7689"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17239.225562758642,
            "unit": "iter/sec",
            "range": "stddev: 0.0009767372687814245",
            "extra": "mean: 58.00724611204512 usec\nrounds: 4227"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60028.699003797614,
            "unit": "iter/sec",
            "range": "stddev: 0.0006610864865920941",
            "extra": "mean: 16.658698532459226 usec\nrounds: 9275"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 46228.131182749974,
            "unit": "iter/sec",
            "range": "stddev: 0.0008382709506050376",
            "extra": "mean: 21.6318500102628 usec\nrounds: 9825"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 51800.81383578685,
            "unit": "iter/sec",
            "range": "stddev: 0.0007746619642033501",
            "extra": "mean: 19.304716006394962 usec\nrounds: 8684"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 43105.726672326484,
            "unit": "iter/sec",
            "range": "stddev: 0.0009053220493353587",
            "extra": "mean: 23.198773740705583 usec\nrounds: 9499"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 45454.72485529232,
            "unit": "iter/sec",
            "range": "stddev: 0.0008859360892917511",
            "extra": "mean: 21.999913170381216 usec\nrounds: 7228"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 48185.27286948772,
            "unit": "iter/sec",
            "range": "stddev: 0.0007506493603573513",
            "extra": "mean: 20.753228952517322 usec\nrounds: 8275"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35155.299215351966,
            "unit": "iter/sec",
            "range": "stddev: 0.0008936816160880394",
            "extra": "mean: 28.44521373219631 usec\nrounds: 5843"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 31089.696588034592,
            "unit": "iter/sec",
            "range": "stddev: 0.0010029028578564835",
            "extra": "mean: 32.16499708089359 usec\nrounds: 4365"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37517.39020841485,
            "unit": "iter/sec",
            "range": "stddev: 0.0007849157611410761",
            "extra": "mean: 26.654306028347037 usec\nrounds: 6708"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3df2a27c5a549e01b9e350c710707cf375a4337a",
          "message": "Merge pull request #102 from amsdal/feature/pgvector\n\nVector operations",
          "timestamp": "2025-06-26T23:14:44+03:00",
          "tree_id": "eb3bf637f8554a0bb911683e534473d65fd845be",
          "url": "https://github.com/amsdal/amsdal-glue/commit/3df2a27c5a549e01b9e350c710707cf375a4337a"
        },
        "date": 1750968943476,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48458.38214993146,
            "unit": "iter/sec",
            "range": "stddev: 0.000012886948497119722",
            "extra": "mean: 20.63626467978181 usec\nrounds: 879"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2018.1670328621099,
            "unit": "iter/sec",
            "range": "stddev: 0.0010673507202414681",
            "extra": "mean: 495.4991255514797 usec\nrounds: 1572"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 224.56789980134502,
            "unit": "iter/sec",
            "range": "stddev: 0.00005563337838894613",
            "extra": "mean: 4.452996180151348 msec\nrounds: 216"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 19.955146763359437,
            "unit": "iter/sec",
            "range": "stddev: 0.012297494738333229",
            "extra": "mean: 50.11238513345069 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11621.685342068968,
            "unit": "iter/sec",
            "range": "stddev: 0.0009981557129308731",
            "extra": "mean: 86.04603984416373 usec\nrounds: 4457"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 16453.245614752148,
            "unit": "iter/sec",
            "range": "stddev: 0.0011795350455350451",
            "extra": "mean: 60.77828189128775 usec\nrounds: 5937"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 28289.832105276895,
            "unit": "iter/sec",
            "range": "stddev: 0.0009679513553531825",
            "extra": "mean: 35.34838935341261 usec\nrounds: 5084"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 29480.35588644195,
            "unit": "iter/sec",
            "range": "stddev: 0.0008021069545832788",
            "extra": "mean: 33.920893080530995 usec\nrounds: 9602"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16013.610680011821,
            "unit": "iter/sec",
            "range": "stddev: 0.0008216898071911789",
            "extra": "mean: 62.44687846996301 usec\nrounds: 7574"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 30333.337893808122,
            "unit": "iter/sec",
            "range": "stddev: 0.0008019045707322261",
            "extra": "mean: 32.9670280105945 usec\nrounds: 11955"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 18479.934947008514,
            "unit": "iter/sec",
            "range": "stddev: 0.0009450125014542029",
            "extra": "mean: 54.11274459934597 usec\nrounds: 7362"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14188.86186417765,
            "unit": "iter/sec",
            "range": "stddev: 0.0008127253106862305",
            "extra": "mean: 70.47781630214338 usec\nrounds: 6151"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16953.97571093138,
            "unit": "iter/sec",
            "range": "stddev: 0.0007500902783585514",
            "extra": "mean: 58.983215326611095 usec\nrounds: 6994"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27568.87310942953,
            "unit": "iter/sec",
            "range": "stddev: 0.0006522210211953768",
            "extra": "mean: 36.27279200098914 usec\nrounds: 10690"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 16065.909235460354,
            "unit": "iter/sec",
            "range": "stddev: 0.0008340650984098552",
            "extra": "mean: 62.24359825168313 usec\nrounds: 7173"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15137.820079158944,
            "unit": "iter/sec",
            "range": "stddev: 0.0011302614537808315",
            "extra": "mean: 66.05970970528008 usec\nrounds: 4618"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 57383.75159873879,
            "unit": "iter/sec",
            "range": "stddev: 0.0007226808588969802",
            "extra": "mean: 17.426535772575363 usec\nrounds: 9137"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 42638.70605579306,
            "unit": "iter/sec",
            "range": "stddev: 0.0009289190472722174",
            "extra": "mean: 23.452869294192297 usec\nrounds: 8933"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 50166.93382987362,
            "unit": "iter/sec",
            "range": "stddev: 0.0008108383195370492",
            "extra": "mean: 19.93344866144711 usec\nrounds: 8418"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 57635.24969127524,
            "unit": "iter/sec",
            "range": "stddev: 0.000704545220967972",
            "extra": "mean: 17.350493063819915 usec\nrounds: 9333"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 47129.080349447664,
            "unit": "iter/sec",
            "range": "stddev: 0.0007970284167299047",
            "extra": "mean: 21.218321948684483 usec\nrounds: 6930"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 49632.92079392423,
            "unit": "iter/sec",
            "range": "stddev: 0.0006714431984491563",
            "extra": "mean: 20.147917632169936 usec\nrounds: 7647"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38512.55053920679,
            "unit": "iter/sec",
            "range": "stddev: 0.0007678838227438957",
            "extra": "mean: 25.96556151174599 usec\nrounds: 6568"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 29319.211444687997,
            "unit": "iter/sec",
            "range": "stddev: 0.0009570918264912802",
            "extra": "mean: 34.10732931499692 usec\nrounds: 6704"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 37186.693567594935,
            "unit": "iter/sec",
            "range": "stddev: 0.0008543712688099027",
            "extra": "mean: 26.891339456740937 usec\nrounds: 6890"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2165259e9966447c52305e486b08e12025b22c81",
          "message": "Merge pull request #104 from amsdal/feature/elasticsearch-connection\n\nElasticsearch connection",
          "timestamp": "2025-08-06T22:29:16+03:00",
          "tree_id": "ba148c4870f3f5782d98573cbff129b643a3f091",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2165259e9966447c52305e486b08e12025b22c81"
        },
        "date": 1754508617258,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 46296.10562403716,
            "unit": "iter/sec",
            "range": "stddev: 0.000019904760591932773",
            "extra": "mean: 21.600088960415608 usec\nrounds: 518"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2084.3806408143655,
            "unit": "iter/sec",
            "range": "stddev: 0.00003590749805234713",
            "extra": "mean: 479.7588215985833 usec\nrounds: 1658"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 203.79464034643814,
            "unit": "iter/sec",
            "range": "stddev: 0.0038004282786588497",
            "extra": "mean: 4.906900389038999 msec\nrounds: 207"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.24305077923832,
            "unit": "iter/sec",
            "range": "stddev: 0.018266571674287687",
            "extra": "mean: 54.81539311056787 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11249.258704025751,
            "unit": "iter/sec",
            "range": "stddev: 0.001160028060449493",
            "extra": "mean: 88.89474642823636 usec\nrounds: 5297"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 15454.071115740771,
            "unit": "iter/sec",
            "range": "stddev: 0.0014005548196213014",
            "extra": "mean: 64.7078683998968 usec\nrounds: 6272"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 28403.611981865804,
            "unit": "iter/sec",
            "range": "stddev: 0.0010064227124942887",
            "extra": "mean: 35.206789919480904 usec\nrounds: 6017"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 28248.320824369,
            "unit": "iter/sec",
            "range": "stddev: 0.0009098531781145638",
            "extra": "mean: 35.40033427889028 usec\nrounds: 10216"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 15392.867423664751,
            "unit": "iter/sec",
            "range": "stddev: 0.0009521949844522948",
            "extra": "mean: 64.96515382589573 usec\nrounds: 7666"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34657.435827282156,
            "unit": "iter/sec",
            "range": "stddev: 0.0006631929945855305",
            "extra": "mean: 28.85383687886122 usec\nrounds: 12829"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 15995.789526289125,
            "unit": "iter/sec",
            "range": "stddev: 0.0011694300486123738",
            "extra": "mean: 62.51645149221907 usec\nrounds: 8009"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 13824.784931063743,
            "unit": "iter/sec",
            "range": "stddev: 0.0008862824306851033",
            "extra": "mean: 72.33385582390072 usec\nrounds: 7950"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 14951.323933609458,
            "unit": "iter/sec",
            "range": "stddev: 0.0011171656344564473",
            "extra": "mean: 66.88370905750192 usec\nrounds: 4603"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23670.144388259934,
            "unit": "iter/sec",
            "range": "stddev: 0.00089093357857485",
            "extra": "mean: 42.247313053822616 usec\nrounds: 12139"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15278.871287522245,
            "unit": "iter/sec",
            "range": "stddev: 0.0010276111569006332",
            "extra": "mean: 65.4498608687585 usec\nrounds: 8111"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16168.018668716748,
            "unit": "iter/sec",
            "range": "stddev: 0.0012390916636823082",
            "extra": "mean: 61.85049760827433 usec\nrounds: 4368"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 51370.60885135163,
            "unit": "iter/sec",
            "range": "stddev: 0.0008704374208507818",
            "extra": "mean: 19.46638403476288 usec\nrounds: 8198"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 52526.4242290063,
            "unit": "iter/sec",
            "range": "stddev: 0.000839969141571762",
            "extra": "mean: 19.038036848656777 usec\nrounds: 8209"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 49489.66477979925,
            "unit": "iter/sec",
            "range": "stddev: 0.0008264526165009836",
            "extra": "mean: 20.206239109709657 usec\nrounds: 8351"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 42379.88552022974,
            "unit": "iter/sec",
            "range": "stddev: 0.0009799326998149508",
            "extra": "mean: 23.59609960538135 usec\nrounds: 5276"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 38956.88904338463,
            "unit": "iter/sec",
            "range": "stddev: 0.0009730050452826484",
            "extra": "mean: 25.669400831425282 usec\nrounds: 4779"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 37897.64054612925,
            "unit": "iter/sec",
            "range": "stddev: 0.0010082071473039545",
            "extra": "mean: 26.386866981409923 usec\nrounds: 4787"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35414.096553070216,
            "unit": "iter/sec",
            "range": "stddev: 0.0008924435856287865",
            "extra": "mean: 28.237343242723647 usec\nrounds: 6278"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 32754.35718113369,
            "unit": "iter/sec",
            "range": "stddev: 0.0010012870810308732",
            "extra": "mean: 30.53028928242847 usec\nrounds: 5872"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36408.80026033649,
            "unit": "iter/sec",
            "range": "stddev: 0.0008831140652645837",
            "extra": "mean: 27.46588717149775 usec\nrounds: 7366"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a9f6e121cf0bbba9c515ebd03fea0d30fdf97ec",
          "message": "Merge pull request #105 from amsdal/fix-for-connections-conflict\n\nIgnore KeyError when popping from connections in ConnectionPool",
          "timestamp": "2025-08-26T20:44:18+03:00",
          "tree_id": "5874998bdf28c7265722bd4825508d8d3e46a07d",
          "url": "https://github.com/amsdal/amsdal-glue/commit/0a9f6e121cf0bbba9c515ebd03fea0d30fdf97ec"
        },
        "date": 1756230318091,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47013.48945086162,
            "unit": "iter/sec",
            "range": "stddev: 0.000019541700782703434",
            "extra": "mean: 21.27049090974618 usec\nrounds: 573"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2162.76483809115,
            "unit": "iter/sec",
            "range": "stddev: 0.000033194425202192785",
            "extra": "mean: 462.3711197758315 usec\nrounds: 1766"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 213.9755380096531,
            "unit": "iter/sec",
            "range": "stddev: 0.003548011065450357",
            "extra": "mean: 4.673431408570109 msec\nrounds: 217"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.831792547077974,
            "unit": "iter/sec",
            "range": "stddev: 0.01896959734047054",
            "extra": "mean: 53.101689470085226 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11370.963702141962,
            "unit": "iter/sec",
            "range": "stddev: 0.0011969880299788978",
            "extra": "mean: 87.94329365519202 usec\nrounds: 5146"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 10782.331370533759,
            "unit": "iter/sec",
            "range": "stddev: 0.002211588227779081",
            "extra": "mean: 92.74432083703405 usec\nrounds: 1736"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 30215.39415795441,
            "unit": "iter/sec",
            "range": "stddev: 0.0008804646961864859",
            "extra": "mean: 33.095712562026705 usec\nrounds: 5822"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 31742.506335094964,
            "unit": "iter/sec",
            "range": "stddev: 0.0008676650639947935",
            "extra": "mean: 31.503498477509506 usec\nrounds: 8546"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 15945.469660923425,
            "unit": "iter/sec",
            "range": "stddev: 0.000903616758161475",
            "extra": "mean: 62.713737585957595 usec\nrounds: 7262"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 28699.328075777597,
            "unit": "iter/sec",
            "range": "stddev: 0.0009333798435826011",
            "extra": "mean: 34.84402134292496 usec\nrounds: 11846"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 17627.75105946647,
            "unit": "iter/sec",
            "range": "stddev: 0.0010794727490689208",
            "extra": "mean: 56.72873395060677 usec\nrounds: 7010"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14055.158132001126,
            "unit": "iter/sec",
            "range": "stddev: 0.0008734036969629364",
            "extra": "mean: 71.14825679002328 usec\nrounds: 7001"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17195.100321868802,
            "unit": "iter/sec",
            "range": "stddev: 0.0008043182971587334",
            "extra": "mean: 58.156101522024606 usec\nrounds: 8244"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23761.42024521989,
            "unit": "iter/sec",
            "range": "stddev: 0.0009341046243803438",
            "extra": "mean: 42.08502647063662 usec\nrounds: 11521"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15569.511790454299,
            "unit": "iter/sec",
            "range": "stddev: 0.0009752852963486421",
            "extra": "mean: 64.22808970883096 usec\nrounds: 7592"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 13854.531833159072,
            "unit": "iter/sec",
            "range": "stddev: 0.0014256241236098993",
            "extra": "mean: 72.17854865413975 usec\nrounds: 4712"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 52897.87280302353,
            "unit": "iter/sec",
            "range": "stddev: 0.0008812683223225204",
            "extra": "mean: 18.90435185784715 usec\nrounds: 9475"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 53809.06401337348,
            "unit": "iter/sec",
            "range": "stddev: 0.0008714194589116819",
            "extra": "mean: 18.58422959655021 usec\nrounds: 9606"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 34685.437377224545,
            "unit": "iter/sec",
            "range": "stddev: 0.0011238053250035747",
            "extra": "mean: 28.830543179387117 usec\nrounds: 7864"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 98503.88597739911,
            "unit": "iter/sec",
            "range": "stddev: 0.000008726281437389047",
            "extra": "mean: 10.151883756438213 usec\nrounds: 5042"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 44891.78337371444,
            "unit": "iter/sec",
            "range": "stddev: 0.00098314393627719",
            "extra": "mean: 22.2757913552958 usec\nrounds: 8239"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 33534.79414997372,
            "unit": "iter/sec",
            "range": "stddev: 0.0011296798852940529",
            "extra": "mean: 29.819774516217915 usec\nrounds: 7807"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 34088.505875346666,
            "unit": "iter/sec",
            "range": "stddev: 0.001059861722069282",
            "extra": "mean: 29.33540131259362 usec\nrounds: 6476"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35096.873671351386,
            "unit": "iter/sec",
            "range": "stddev: 0.0009618262581191612",
            "extra": "mean: 28.492566299894467 usec\nrounds: 7320"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 56801.583801726454,
            "unit": "iter/sec",
            "range": "stddev: 0.000011433857468498914",
            "extra": "mean: 17.605142903948494 usec\nrounds: 4111"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6f035d4441773bd7044064a98274d739d8b553ea",
          "message": "Merge pull request #106 from amsdal/bugfix/fixed-regexps-for-sqlite\n\nBugfix/fixed regexps for sqlite",
          "timestamp": "2025-09-03T16:17:41+03:00",
          "tree_id": "fc659d286b939c9be1a4672018017d515aae15c1",
          "url": "https://github.com/amsdal/amsdal-glue/commit/6f035d4441773bd7044064a98274d739d8b553ea"
        },
        "date": 1756905489536,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 45739.3926402556,
            "unit": "iter/sec",
            "range": "stddev: 0.000019069562784591285",
            "extra": "mean: 21.86299253829383 usec\nrounds: 506"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2110.7697690376863,
            "unit": "iter/sec",
            "range": "stddev: 0.00002838397013251872",
            "extra": "mean: 473.7608121305937 usec\nrounds: 1663"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 205.66868238133142,
            "unit": "iter/sec",
            "range": "stddev: 0.0038917514179956873",
            "extra": "mean: 4.862188975110438 msec\nrounds: 211"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 17.186836014847945,
            "unit": "iter/sec",
            "range": "stddev: 0.02121859314679086",
            "extra": "mean: 58.18406594070522 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11000.98438849046,
            "unit": "iter/sec",
            "range": "stddev: 0.0012105985998931356",
            "extra": "mean: 90.90095619499544 usec\nrounds: 5148"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 14459.8716075412,
            "unit": "iter/sec",
            "range": "stddev: 0.0015384152297481784",
            "extra": "mean: 69.15690727699642 usec\nrounds: 5508"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 41902.79383513256,
            "unit": "iter/sec",
            "range": "stddev: 0.000010306697297551401",
            "extra": "mean: 23.864757179068334 usec\nrounds: 1769"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 25758.628443958376,
            "unit": "iter/sec",
            "range": "stddev: 0.001139059556405806",
            "extra": "mean: 38.821942797755895 usec\nrounds: 10112"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 14887.786771544628,
            "unit": "iter/sec",
            "range": "stddev: 0.0010108630799290246",
            "extra": "mean: 67.16915115356993 usec\nrounds: 6969"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 28670.995183772437,
            "unit": "iter/sec",
            "range": "stddev: 0.0009175792578816309",
            "extra": "mean: 34.87845446557754 usec\nrounds: 12857"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 17588.854223683677,
            "unit": "iter/sec",
            "range": "stddev: 0.0010495588188204948",
            "extra": "mean: 56.85418659354649 usec\nrounds: 7738"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 13653.41015016964,
            "unit": "iter/sec",
            "range": "stddev: 0.0009261407732893406",
            "extra": "mean: 73.24177542469675 usec\nrounds: 7131"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16331.162442574443,
            "unit": "iter/sec",
            "range": "stddev: 0.0009025053682245059",
            "extra": "mean: 61.23262832736602 usec\nrounds: 7288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 24100.946192831536,
            "unit": "iter/sec",
            "range": "stddev: 0.0008798801384559393",
            "extra": "mean: 41.4921469057275 usec\nrounds: 12942"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15070.625548276048,
            "unit": "iter/sec",
            "range": "stddev: 0.001054467026889248",
            "extra": "mean: 66.35424633149296 usec\nrounds: 7278"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 13643.114379338478,
            "unit": "iter/sec",
            "range": "stddev: 0.0014543292527576777",
            "extra": "mean: 73.29704730134262 usec\nrounds: 4978"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 50148.721597694515,
            "unit": "iter/sec",
            "range": "stddev: 0.0009353313703388524",
            "extra": "mean: 19.9406877810814 usec\nrounds: 9045"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 101370.93802850552,
            "unit": "iter/sec",
            "range": "stddev: 0.000008621132574681626",
            "extra": "mean: 9.864760250307636 usec\nrounds: 4590"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 32912.663184648474,
            "unit": "iter/sec",
            "range": "stddev: 0.0012333982968038024",
            "extra": "mean: 30.383442214619453 usec\nrounds: 8194"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 51337.035628678925,
            "unit": "iter/sec",
            "range": "stddev: 0.0008726719454075697",
            "extra": "mean: 19.479114595416178 usec\nrounds: 8992"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 41195.942082640795,
            "unit": "iter/sec",
            "range": "stddev: 0.0010127924044577093",
            "extra": "mean: 24.27423550586506 usec\nrounds: 6781"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 43504.47571681845,
            "unit": "iter/sec",
            "range": "stddev: 0.0009336198357724815",
            "extra": "mean: 22.986140702148692 usec\nrounds: 7047"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 32491.620552080778,
            "unit": "iter/sec",
            "range": "stddev: 0.0010426872143766278",
            "extra": "mean: 30.77716602030057 usec\nrounds: 5734"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35208.28820383867,
            "unit": "iter/sec",
            "range": "stddev: 0.0009261934007348266",
            "extra": "mean: 28.402403269664575 usec\nrounds: 6941"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 33300.70736489462,
            "unit": "iter/sec",
            "range": "stddev: 0.0009688563287626073",
            "extra": "mean: 30.02939214000581 usec\nrounds: 6634"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bdce45fd771196ae40fb752ab46a52a7af880d4e",
          "message": "Merge pull request #107 from amsdal/bugfix/postgres-drop-null\n\nBugfix/postgres drop null",
          "timestamp": "2025-09-04T17:00:34+03:00",
          "tree_id": "efa049e0d4cf5aaec5090a38dad36196e545da44",
          "url": "https://github.com/amsdal/amsdal-glue/commit/bdce45fd771196ae40fb752ab46a52a7af880d4e"
        },
        "date": 1756994507134,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47478.01113493972,
            "unit": "iter/sec",
            "range": "stddev: 0.000017330361986524416",
            "extra": "mean: 21.062381849944135 usec\nrounds: 655"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2096.4453937169887,
            "unit": "iter/sec",
            "range": "stddev: 0.00003718692071062674",
            "extra": "mean: 476.997876022425 usec\nrounds: 1728"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 200.91151745662674,
            "unit": "iter/sec",
            "range": "stddev: 0.004303624450045489",
            "extra": "mean: 4.977315450399116 msec\nrounds: 209"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.69027368123314,
            "unit": "iter/sec",
            "range": "stddev: 0.018409803301248535",
            "extra": "mean: 53.50376442074776 msec\nrounds: 10"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10823.080000791047,
            "unit": "iter/sec",
            "range": "stddev: 0.0013252995452187025",
            "extra": "mean: 92.39514074800435 usec\nrounds: 5101"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 14568.24670503891,
            "unit": "iter/sec",
            "range": "stddev: 0.001600179753837544",
            "extra": "mean: 68.64243997557489 usec\nrounds: 6061"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 45028.74292157974,
            "unit": "iter/sec",
            "range": "stddev: 0.000009446207267459783",
            "extra": "mean: 22.20803724726582 usec\nrounds: 3674"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 26209.961696067487,
            "unit": "iter/sec",
            "range": "stddev: 0.0011714632127598572",
            "extra": "mean: 38.15343233218227 usec\nrounds: 9910"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 15169.40606676122,
            "unit": "iter/sec",
            "range": "stddev: 0.001086534853862354",
            "extra": "mean: 65.92215908776892 usec\nrounds: 6767"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 29167.890561925324,
            "unit": "iter/sec",
            "range": "stddev: 0.0009460791029528876",
            "extra": "mean: 34.28427564471744 usec\nrounds: 13919"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 16877.55746893505,
            "unit": "iter/sec",
            "range": "stddev: 0.0012388324089969537",
            "extra": "mean: 59.25027965928168 usec\nrounds: 7305"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 13993.485179115161,
            "unit": "iter/sec",
            "range": "stddev: 0.0008887914387661568",
            "extra": "mean: 71.46182578536394 usec\nrounds: 7896"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16114.249329957463,
            "unit": "iter/sec",
            "range": "stddev: 0.0009720215023179909",
            "extra": "mean: 62.056877706424295 usec\nrounds: 6640"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23389.811107878806,
            "unit": "iter/sec",
            "range": "stddev: 0.0009554746142040609",
            "extra": "mean: 42.75365865024674 usec\nrounds: 12217"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 14584.793302922944,
            "unit": "iter/sec",
            "range": "stddev: 0.0010928482465332135",
            "extra": "mean: 68.56456442201272 usec\nrounds: 7582"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 12832.845104434597,
            "unit": "iter/sec",
            "range": "stddev: 0.0016188563776823321",
            "extra": "mean: 77.92504248761125 usec\nrounds: 4599"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 49462.953865213254,
            "unit": "iter/sec",
            "range": "stddev: 0.0009827329664597653",
            "extra": "mean: 20.217150854455717 usec\nrounds: 9205"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 50683.61408269445,
            "unit": "iter/sec",
            "range": "stddev: 0.0009315739566748693",
            "extra": "mean: 19.730242566530844 usec\nrounds: 8953"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 43014.40806047175,
            "unit": "iter/sec",
            "range": "stddev: 0.0010465953268553145",
            "extra": "mean: 23.248024210728442 usec\nrounds: 7741"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 36720.96150692212,
            "unit": "iter/sec",
            "range": "stddev: 0.001128191265579829",
            "extra": "mean: 27.23240239260876 usec\nrounds: 9090"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 41672.344381676696,
            "unit": "iter/sec",
            "range": "stddev: 0.0010511426184694086",
            "extra": "mean: 23.996730081730156 usec\nrounds: 7577"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 44339.20988522862,
            "unit": "iter/sec",
            "range": "stddev: 0.0009431880512100826",
            "extra": "mean: 22.55340143833156 usec\nrounds: 7994"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 32219.043657611983,
            "unit": "iter/sec",
            "range": "stddev: 0.0010589266537379268",
            "extra": "mean: 31.037544460564483 usec\nrounds: 6124"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 31202.47055445509,
            "unit": "iter/sec",
            "range": "stddev: 0.0010626379428924104",
            "extra": "mean: 32.04874428948768 usec\nrounds: 5755"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34096.96915875573,
            "unit": "iter/sec",
            "range": "stddev: 0.000985715720091018",
            "extra": "mean: 29.328119908370528 usec\nrounds: 6753"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "227d134bd33481df8ab79f74a53328ae5617b324",
          "message": "Merge pull request #108 from amsdal/feature/recerate-sqlite-table-on-constraint-migration\n\nRecreate SQLite tables on constraint change",
          "timestamp": "2025-09-20T22:47:40+03:00",
          "tree_id": "2498a5405eebf2f89eb4f675f7efb690ec94dc2a",
          "url": "https://github.com/amsdal/amsdal-glue/commit/227d134bd33481df8ab79f74a53328ae5617b324"
        },
        "date": 1758397688643,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47994.55483814778,
            "unit": "iter/sec",
            "range": "stddev: 0.00001642341519015984",
            "extra": "mean: 20.835696952962763 usec\nrounds: 854"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2154.518487848495,
            "unit": "iter/sec",
            "range": "stddev: 0.00003083766556824099",
            "extra": "mean: 464.14083037115233 usec\nrounds: 1771"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 213.3097739386079,
            "unit": "iter/sec",
            "range": "stddev: 0.0034227859116698163",
            "extra": "mean: 4.688017719655956 msec\nrounds: 218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 19.22953938148806,
            "unit": "iter/sec",
            "range": "stddev: 0.016906680841653043",
            "extra": "mean: 52.00332572514361 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11326.572121011726,
            "unit": "iter/sec",
            "range": "stddev: 0.001126542988365992",
            "extra": "mean: 88.28796473603143 usec\nrounds: 4643"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 15555.508240664902,
            "unit": "iter/sec",
            "range": "stddev: 0.001319776921053427",
            "extra": "mean: 64.28590982233675 usec\nrounds: 6131"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 25810.750116628158,
            "unit": "iter/sec",
            "range": "stddev: 0.001218342321372333",
            "extra": "mean: 38.74354660292365 usec\nrounds: 5452"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34602.99238194274,
            "unit": "iter/sec",
            "range": "stddev: 0.0007345999792674733",
            "extra": "mean: 28.89923475294122 usec\nrounds: 9797"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 15955.553506451828,
            "unit": "iter/sec",
            "range": "stddev: 0.0009188635163921693",
            "extra": "mean: 62.67410275648773 usec\nrounds: 7318"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 30647.731994005848,
            "unit": "iter/sec",
            "range": "stddev: 0.0008123810880923468",
            "extra": "mean: 32.62884184042011 usec\nrounds: 12937"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 15685.293395939067,
            "unit": "iter/sec",
            "range": "stddev: 0.0012729797609485917",
            "extra": "mean: 63.7539875574722 usec\nrounds: 7786"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 16396.104831208013,
            "unit": "iter/sec",
            "range": "stddev: 0.000011361272332522183",
            "extra": "mean: 60.9900955315082 usec\nrounds: 6674"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 14876.795515836524,
            "unit": "iter/sec",
            "range": "stddev: 0.0012007010566449305",
            "extra": "mean: 67.21877698295229 usec\nrounds: 8128"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 26599.591642937736,
            "unit": "iter/sec",
            "range": "stddev: 0.0007880335102463782",
            "extra": "mean: 37.594562105448816 usec\nrounds: 10915"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 13783.178477333437,
            "unit": "iter/sec",
            "range": "stddev: 0.0012249285282062094",
            "extra": "mean: 72.55220569366558 usec\nrounds: 7214"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15829.27502379918,
            "unit": "iter/sec",
            "range": "stddev: 0.001250027941020068",
            "extra": "mean: 63.1740871579089 usec\nrounds: 3760"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 56122.23883157409,
            "unit": "iter/sec",
            "range": "stddev: 0.0007811576399630476",
            "extra": "mean: 17.81824853782214 usec\nrounds: 9281"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 55845.73744466929,
            "unit": "iter/sec",
            "range": "stddev: 0.0007900648589618932",
            "extra": "mean: 17.90646960281933 usec\nrounds: 8866"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 33827.49769408708,
            "unit": "iter/sec",
            "range": "stddev: 0.0011465393138982611",
            "extra": "mean: 29.561749114383836 usec\nrounds: 7832"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 50125.89896167952,
            "unit": "iter/sec",
            "range": "stddev: 0.0008873589768050387",
            "extra": "mean: 19.94976690122774 usec\nrounds: 8008"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 47688.62160337396,
            "unit": "iter/sec",
            "range": "stddev: 0.0008395849511864745",
            "extra": "mean: 20.969362635745593 usec\nrounds: 8168"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 87561.40395468123,
            "unit": "iter/sec",
            "range": "stddev: 0.0000071207141130381005",
            "extra": "mean: 11.420556944445131 usec\nrounds: 2223"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 34884.4401555154,
            "unit": "iter/sec",
            "range": "stddev: 0.0009392622114666919",
            "extra": "mean: 28.666075635497766 usec\nrounds: 5945"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36204.15532054525,
            "unit": "iter/sec",
            "range": "stddev: 0.0008300214970402108",
            "extra": "mean: 27.621138820839075 usec\nrounds: 6495"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36997.391575829024,
            "unit": "iter/sec",
            "range": "stddev: 0.0008285910810568366",
            "extra": "mean: 27.02893251137509 usec\nrounds: 6632"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "dabd7c5ef3fad01ea2403fb678943cf1ea847b07",
          "message": "Merge pull request #109 from amsdal/bugfix/nested-transaction-in-sqlite-schema-migrations\n\nFix for nested transactions in SQLite connection during schema migration",
          "timestamp": "2025-09-21T14:43:03+03:00",
          "tree_id": "ec36ac1210981cdcec4760eea1531d2161792788",
          "url": "https://github.com/amsdal/amsdal-glue/commit/dabd7c5ef3fad01ea2403fb678943cf1ea847b07"
        },
        "date": 1758455011553,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47519.44243525491,
            "unit": "iter/sec",
            "range": "stddev: 0.000017479105013836656",
            "extra": "mean: 21.044017958807004 usec\nrounds: 862"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2151.0524723439376,
            "unit": "iter/sec",
            "range": "stddev: 0.000027994775004030257",
            "extra": "mean: 464.88870581122075 usec\nrounds: 1517"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 210.93453652108616,
            "unit": "iter/sec",
            "range": "stddev: 0.003648180745464854",
            "extra": "mean: 4.740807344747145 msec\nrounds: 215"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.69101540461881,
            "unit": "iter/sec",
            "range": "stddev: 0.018119418067571755",
            "extra": "mean: 53.50164120847529 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11277.090812503118,
            "unit": "iter/sec",
            "range": "stddev: 0.0011510653565920221",
            "extra": "mean: 88.67535223634819 usec\nrounds: 5294"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 15336.355953992927,
            "unit": "iter/sec",
            "range": "stddev: 0.0014061226568751275",
            "extra": "mean: 65.20453770112469 usec\nrounds: 6034"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 27736.53764064063,
            "unit": "iter/sec",
            "range": "stddev: 0.0010687379280418937",
            "extra": "mean: 36.05352668585289 usec\nrounds: 5660"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 27996.948938223784,
            "unit": "iter/sec",
            "range": "stddev: 0.0010057625116357027",
            "extra": "mean: 35.71817779882136 usec\nrounds: 9785"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 18857.68033949369,
            "unit": "iter/sec",
            "range": "stddev: 0.000010503308944187982",
            "extra": "mean: 53.02879155850878 usec\nrounds: 4335"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 29986.668825454948,
            "unit": "iter/sec",
            "range": "stddev: 0.0009124940646397908",
            "extra": "mean: 33.34815233465094 usec\nrounds: 13762"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 17508.14239481546,
            "unit": "iter/sec",
            "range": "stddev: 0.0011101671468439988",
            "extra": "mean: 57.11628209604474 usec\nrounds: 6188"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14176.13052845971,
            "unit": "iter/sec",
            "range": "stddev: 0.0008341928377227172",
            "extra": "mean: 70.54111120043798 usec\nrounds: 7134"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16877.155322706425,
            "unit": "iter/sec",
            "range": "stddev: 0.0008197173777043555",
            "extra": "mean: 59.25169146571791 usec\nrounds: 6954"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23752.693622701052,
            "unit": "iter/sec",
            "range": "stddev: 0.0009153119603293301",
            "extra": "mean: 42.10048830185199 usec\nrounds: 10744"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15701.178549505672,
            "unit": "iter/sec",
            "range": "stddev: 0.000966745710696391",
            "extra": "mean: 63.689486546949915 usec\nrounds: 6875"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16347.371752522162,
            "unit": "iter/sec",
            "range": "stddev: 0.0011797575978965554",
            "extra": "mean: 61.17191283948838 usec\nrounds: 4032"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 52663.85063387625,
            "unit": "iter/sec",
            "range": "stddev: 0.0008354313350964499",
            "extra": "mean: 18.988357060179446 usec\nrounds: 8052"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 40057.51771330921,
            "unit": "iter/sec",
            "range": "stddev: 0.0010414422734066349",
            "extra": "mean: 24.964103046948104 usec\nrounds: 9090"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 46474.31243373109,
            "unit": "iter/sec",
            "range": "stddev: 0.0009320994826177465",
            "extra": "mean: 21.517262927255256 usec\nrounds: 8077"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 51774.17192595978,
            "unit": "iter/sec",
            "range": "stddev: 0.0008460752375169793",
            "extra": "mean: 19.314649810914617 usec\nrounds: 8333"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 46846.03470348151,
            "unit": "iter/sec",
            "range": "stddev: 0.0008606448884964987",
            "extra": "mean: 21.346523912421596 usec\nrounds: 7896"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 34414.86009855127,
            "unit": "iter/sec",
            "range": "stddev: 0.001081429169529329",
            "extra": "mean: 29.05721531734764 usec\nrounds: 7753"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35103.5796776279,
            "unit": "iter/sec",
            "range": "stddev: 0.0009965962226223635",
            "extra": "mean: 28.487123227415942 usec\nrounds: 6835"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34999.41100161849,
            "unit": "iter/sec",
            "range": "stddev: 0.0009354261730516041",
            "extra": "mean: 28.571909394525427 usec\nrounds: 7156"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34970.22660274544,
            "unit": "iter/sec",
            "range": "stddev: 0.0009940226214498046",
            "extra": "mean: 28.595754078456334 usec\nrounds: 6965"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "495e24d802e76c2f9a4a603c6459669f86de2e79",
          "message": "Merge pull request #110 from amsdal/fix-for-async-vector\n\nFix for vector async operation in postgres",
          "timestamp": "2025-11-03T16:06:28+02:00",
          "tree_id": "da3d9c8298f8e05fc37ccfccd587ac10933f7119",
          "url": "https://github.com/amsdal/amsdal-glue/commit/495e24d802e76c2f9a4a603c6459669f86de2e79"
        },
        "date": 1762178850730,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 46928.07413745017,
            "unit": "iter/sec",
            "range": "stddev: 0.00001865711416914782",
            "extra": "mean: 21.30920602177379 usec\nrounds: 519"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2113.978435609703,
            "unit": "iter/sec",
            "range": "stddev: 0.00020984901249392548",
            "extra": "mean: 473.0417222593782 usec\nrounds: 1731"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 206.8518567110556,
            "unit": "iter/sec",
            "range": "stddev: 0.003992864416002631",
            "extra": "mean: 4.834377684106874 msec\nrounds: 201"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 18.736143577822748,
            "unit": "iter/sec",
            "range": "stddev: 0.017427152255599442",
            "extra": "mean: 53.37277630513364 msec\nrounds: 22"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11106.858269313647,
            "unit": "iter/sec",
            "range": "stddev: 0.0012323775331047231",
            "extra": "mean: 90.03446120878569 usec\nrounds: 5090"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 14825.70544450685,
            "unit": "iter/sec",
            "range": "stddev: 0.001511625900933052",
            "extra": "mean: 67.45041601851838 usec\nrounds: 5482"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 27738.39298919451,
            "unit": "iter/sec",
            "range": "stddev: 0.0010284230306031794",
            "extra": "mean: 36.051115159755284 usec\nrounds: 5441"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 36153.12089766772,
            "unit": "iter/sec",
            "range": "stddev: 0.0006431470041294138",
            "extra": "mean: 27.660129337949108 usec\nrounds: 10279"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 14921.695296866903,
            "unit": "iter/sec",
            "range": "stddev: 0.0010511088675569642",
            "extra": "mean: 67.01651388163442 usec\nrounds: 4679"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31898.323598007348,
            "unit": "iter/sec",
            "range": "stddev: 0.000736864080850409",
            "extra": "mean: 31.34960986045263 usec\nrounds: 13892"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 18135.436895396273,
            "unit": "iter/sec",
            "range": "stddev: 0.001001289237405895",
            "extra": "mean: 55.14066221662697 usec\nrounds: 7665"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 13054.829107363345,
            "unit": "iter/sec",
            "range": "stddev: 0.0010341660944716295",
            "extra": "mean: 76.60000692279976 usec\nrounds: 7884"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16948.111417388773,
            "unit": "iter/sec",
            "range": "stddev: 0.000883492718792321",
            "extra": "mean: 59.00362437870213 usec\nrounds: 7924"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 26840.68905481485,
            "unit": "iter/sec",
            "range": "stddev: 0.0008044078990453951",
            "extra": "mean: 37.25686765931271 usec\nrounds: 10800"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15725.80581134619,
            "unit": "iter/sec",
            "range": "stddev: 0.000967235251841925",
            "extra": "mean: 63.5897461787617 usec\nrounds: 7045"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14033.017700388335,
            "unit": "iter/sec",
            "range": "stddev: 0.001363929905369094",
            "extra": "mean: 71.26051013049937 usec\nrounds: 4578"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 101081.80852466222,
            "unit": "iter/sec",
            "range": "stddev: 0.00000833235440778686",
            "extra": "mean: 9.892976932204546 usec\nrounds: 5168"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 44628.09551178831,
            "unit": "iter/sec",
            "range": "stddev: 0.0010477368309273725",
            "extra": "mean: 22.40740924595033 usec\nrounds: 6663"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 37221.856118838725,
            "unit": "iter/sec",
            "range": "stddev: 0.0010334115279231016",
            "extra": "mean: 26.865935884747024 usec\nrounds: 8443"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 52834.54576482795,
            "unit": "iter/sec",
            "range": "stddev: 0.0008242957984628859",
            "extra": "mean: 18.927010453560136 usec\nrounds: 8800"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 48594.07705987042,
            "unit": "iter/sec",
            "range": "stddev: 0.0007946070854101561",
            "extra": "mean: 20.578639630668324 usec\nrounds: 8271"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 36430.78976434539,
            "unit": "iter/sec",
            "range": "stddev: 0.001014577531020463",
            "extra": "mean: 27.44930885299375 usec\nrounds: 8332"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 34920.91951525971,
            "unit": "iter/sec",
            "range": "stddev: 0.0009985547229764094",
            "extra": "mean: 28.63613025891317 usec\nrounds: 6911"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 52074.697781235554,
            "unit": "iter/sec",
            "range": "stddev: 0.000013978304757649425",
            "extra": "mean: 19.2031839378305 usec\nrounds: 4405"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 35338.418998193076,
            "unit": "iter/sec",
            "range": "stddev: 0.0009797749393058292",
            "extra": "mean: 28.297813777439558 usec\nrounds: 7763"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "oleksii.kuzmenko@litslink.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "oleksii.kuzmenko@litslink.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "distinct": true,
          "id": "44d731ac97d7757bf529786a925ce31c584588ed",
          "message": "Update connections version",
          "timestamp": "2025-11-03T17:24:34+02:00",
          "tree_id": "ff97e46e70731582064ce64f6dbc31e87104036c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/44d731ac97d7757bf529786a925ce31c584588ed"
        },
        "date": 1762183710193,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47994.44785183588,
            "unit": "iter/sec",
            "range": "stddev: 0.000016224973782785973",
            "extra": "mean: 20.83574339863456 usec\nrounds: 899"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2145.1234082841024,
            "unit": "iter/sec",
            "range": "stddev: 0.000035943625450434734",
            "extra": "mean: 466.1736458322955 usec\nrounds: 1648"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 209.4269212610729,
            "unit": "iter/sec",
            "range": "stddev: 0.0038216754583918393",
            "extra": "mean: 4.774935304298313 msec\nrounds: 218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 19.541676359334737,
            "unit": "iter/sec",
            "range": "stddev: 0.015410273997768049",
            "extra": "mean: 51.172682507471606 msec\nrounds: 11"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11135.965494198357,
            "unit": "iter/sec",
            "range": "stddev: 0.0011962629500098317",
            "extra": "mean: 89.79912882461629 usec\nrounds: 4765"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 15302.159613546677,
            "unit": "iter/sec",
            "range": "stddev: 0.0014335722579900782",
            "extra": "mean: 65.35025285677463 usec\nrounds: 6026"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 45839.35179007092,
            "unit": "iter/sec",
            "range": "stddev: 0.000009467378896902485",
            "extra": "mean: 21.815317209974292 usec\nrounds: 5624"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 28693.424429338877,
            "unit": "iter/sec",
            "range": "stddev: 0.0010039374406329831",
            "extra": "mean: 34.85119046918308 usec\nrounds: 10596"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16080.899849980662,
            "unit": "iter/sec",
            "range": "stddev: 0.0008903025107186853",
            "extra": "mean: 62.185574770630915 usec\nrounds: 7256"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31674.804409034536,
            "unit": "iter/sec",
            "range": "stddev: 0.0007680018278492209",
            "extra": "mean: 31.570834253195013 usec\nrounds: 13762"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 18399.474651270863,
            "unit": "iter/sec",
            "range": "stddev: 0.0009545854437041592",
            "extra": "mean: 54.349377846553324 usec\nrounds: 7826"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 12840.149487150251,
            "unit": "iter/sec",
            "range": "stddev: 0.0010279730885904203",
            "extra": "mean: 77.88071322695642 usec\nrounds: 7025"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17303.438830964096,
            "unit": "iter/sec",
            "range": "stddev: 0.0008142453188153287",
            "extra": "mean: 57.79198052877926 usec\nrounds: 8218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 23908.717210962917,
            "unit": "iter/sec",
            "range": "stddev: 0.0009293487482897706",
            "extra": "mean: 41.82574879180334 usec\nrounds: 12151"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15739.564157656436,
            "unit": "iter/sec",
            "range": "stddev: 0.000980173663242393",
            "extra": "mean: 63.53416079272784 usec\nrounds: 7767"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16818.665854606475,
            "unit": "iter/sec",
            "range": "stddev: 0.001150236988316321",
            "extra": "mean: 59.45774823311025 usec\nrounds: 4361"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 55888.55903511998,
            "unit": "iter/sec",
            "range": "stddev: 0.0007839184517433677",
            "extra": "mean: 17.89274973741239 usec\nrounds: 9456"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 39724.946695842125,
            "unit": "iter/sec",
            "range": "stddev: 0.0010430845165079418",
            "extra": "mean: 25.17309859863617 usec\nrounds: 8904"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 48132.72137114968,
            "unit": "iter/sec",
            "range": "stddev: 0.000910806964719742",
            "extra": "mean: 20.77588741116539 usec\nrounds: 8493"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 99161.52086168682,
            "unit": "iter/sec",
            "range": "stddev: 0.000008742291557698085",
            "extra": "mean: 10.084556905846847 usec\nrounds: 4598"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 32791.05867798362,
            "unit": "iter/sec",
            "range": "stddev: 0.0011862096085393135",
            "extra": "mean: 30.496118158924034 usec\nrounds: 7795"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 48019.41770327525,
            "unit": "iter/sec",
            "range": "stddev: 0.0008579500244378898",
            "extra": "mean: 20.824908918705884 usec\nrounds: 8588"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 28987.745581735828,
            "unit": "iter/sec",
            "range": "stddev: 0.001163519022884378",
            "extra": "mean: 34.49733602705777 usec\nrounds: 4245"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37279.55641612525,
            "unit": "iter/sec",
            "range": "stddev: 0.0008134849470573757",
            "extra": "mean: 26.8243535099428 usec\nrounds: 7084"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 35013.46178300863,
            "unit": "iter/sec",
            "range": "stddev: 0.0009686791241677889",
            "extra": "mean: 28.560443585880474 usec\nrounds: 6824"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f3fe51385c69984edb74b5907ca67b01c2ac3874",
          "message": "Merge pull request #111 from amsdal/feature/update-libs\n\nLibs update, deprecation fixes",
          "timestamp": "2025-12-21T18:06:16+02:00",
          "tree_id": "51c6cc98c482031d2b4d90c97b52a111304443de",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f3fe51385c69984edb74b5907ca67b01c2ac3874"
        },
        "date": 1766333239215,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49729.34641433815,
            "unit": "iter/sec",
            "range": "stddev: 0.000015625841632508996",
            "extra": "mean: 20.1088506506427 usec\nrounds: 923"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 1962.1027355555684,
            "unit": "iter/sec",
            "range": "stddev: 0.00014409066423862746",
            "extra": "mean: 509.65730890582057 usec\nrounds: 1802"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 209.63322698319274,
            "unit": "iter/sec",
            "range": "stddev: 0.0036270131965374978",
            "extra": "mean: 4.770236161465828 msec\nrounds: 208"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 19.562252908358534,
            "unit": "iter/sec",
            "range": "stddev: 0.0161533850571567",
            "extra": "mean: 51.11885653889697 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10625.49204795382,
            "unit": "iter/sec",
            "range": "stddev: 0.0013030715472808268",
            "extra": "mean: 94.11328863519057 usec\nrounds: 5481"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17952.282743428903,
            "unit": "iter/sec",
            "range": "stddev: 0.001319251291391394",
            "extra": "mean: 55.7032224977646 usec\nrounds: 5870"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29523.118365666654,
            "unit": "iter/sec",
            "range": "stddev: 0.0009687671189730152",
            "extra": "mean: 33.871760686463624 usec\nrounds: 5651"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 37169.955767728745,
            "unit": "iter/sec",
            "range": "stddev: 0.0006409639973747298",
            "extra": "mean: 26.903448749008415 usec\nrounds: 10619"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16079.913432775631,
            "unit": "iter/sec",
            "range": "stddev: 0.0009008125601443658",
            "extra": "mean: 62.18938952505201 usec\nrounds: 6619"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 29583.05437413181,
            "unit": "iter/sec",
            "range": "stddev: 0.0008673415072563154",
            "extra": "mean: 33.80313565168665 usec\nrounds: 5418"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 19678.75343725726,
            "unit": "iter/sec",
            "range": "stddev: 0.0007199613038908322",
            "extra": "mean: 50.816226911341175 usec\nrounds: 6791"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14767.466946439332,
            "unit": "iter/sec",
            "range": "stddev: 0.0007566616052475549",
            "extra": "mean: 67.71642040079973 usec\nrounds: 6604"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16194.293235514837,
            "unit": "iter/sec",
            "range": "stddev: 0.0008673258066077924",
            "extra": "mean: 61.75014775000823 usec\nrounds: 8177"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 28135.166845865577,
            "unit": "iter/sec",
            "range": "stddev: 0.0007085691367620296",
            "extra": "mean: 35.542707298604434 usec\nrounds: 11094"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 14481.48879885769,
            "unit": "iter/sec",
            "range": "stddev: 0.001068938754240221",
            "extra": "mean: 69.05367354763142 usec\nrounds: 7338"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17752.838028966227,
            "unit": "iter/sec",
            "range": "stddev: 0.0010271161453954097",
            "extra": "mean: 56.32902178053789 usec\nrounds: 4919"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 54955.56136255325,
            "unit": "iter/sec",
            "range": "stddev: 0.0008066136292576088",
            "extra": "mean: 18.196520519602963 usec\nrounds: 8260"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 45536.743696308746,
            "unit": "iter/sec",
            "range": "stddev: 0.0009303250258293836",
            "extra": "mean: 21.960287864875614 usec\nrounds: 5305"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 54275.65097050524,
            "unit": "iter/sec",
            "range": "stddev: 0.0007216388682087642",
            "extra": "mean: 18.424468101606468 usec\nrounds: 8501"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 42554.903262969456,
            "unit": "iter/sec",
            "range": "stddev: 0.000978524195008767",
            "extra": "mean: 23.499054711050952 usec\nrounds: 5065"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 52269.76413127425,
            "unit": "iter/sec",
            "range": "stddev: 0.0006884322391718719",
            "extra": "mean: 19.131519275436638 usec\nrounds: 7708"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 37509.9846318413,
            "unit": "iter/sec",
            "range": "stddev: 0.0009681921172063622",
            "extra": "mean: 26.659568373993007 usec\nrounds: 8013"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35626.745042971896,
            "unit": "iter/sec",
            "range": "stddev: 0.000985658257778485",
            "extra": "mean: 28.068800525948426 usec\nrounds: 6669"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 59148.43159345165,
            "unit": "iter/sec",
            "range": "stddev: 0.000008993008528355717",
            "extra": "mean: 16.90661904399018 usec\nrounds: 6393"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34663.51775676757,
            "unit": "iter/sec",
            "range": "stddev: 0.0010012004012853635",
            "extra": "mean: 28.848774293969743 usec\nrounds: 6493"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "committer": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "distinct": true,
          "id": "1faaa80aacd8887cdcde7a71722aaac5a6b98dba",
          "message": "Updated documentation and examples",
          "timestamp": "2026-03-13T14:21:25+02:00",
          "tree_id": "4efca3cc909fbb9a7ca093d38ef3995c3577d99e",
          "url": "https://github.com/amsdal/amsdal-glue/commit/1faaa80aacd8887cdcde7a71722aaac5a6b98dba"
        },
        "date": 1773404556589,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49991.86650664935,
            "unit": "iter/sec",
            "range": "stddev: 0.00001929994787398138",
            "extra": "mean: 20.00325392665608 usec\nrounds: 896"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2216.771120892225,
            "unit": "iter/sec",
            "range": "stddev: 0.00002772014772093951",
            "extra": "mean: 451.10656241205066 usec\nrounds: 1661"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 217.83904275514877,
            "unit": "iter/sec",
            "range": "stddev: 0.0025530489590515236",
            "extra": "mean: 4.590545328111824 msec\nrounds: 218"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.741670306864346,
            "unit": "iter/sec",
            "range": "stddev: 0.012139334441168102",
            "extra": "mean: 48.212124925592676 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11822.19375556818,
            "unit": "iter/sec",
            "range": "stddev: 0.0009305750852210257",
            "extra": "mean: 84.58666984112033 usec\nrounds: 5580"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 26175.9426704945,
            "unit": "iter/sec",
            "range": "stddev: 0.00001345898650606293",
            "extra": "mean: 38.20301765587221 usec\nrounds: 4318"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 28440.059718945446,
            "unit": "iter/sec",
            "range": "stddev: 0.0011113386568372147",
            "extra": "mean: 35.1616701892453 usec\nrounds: 5753"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 36351.00321276748,
            "unit": "iter/sec",
            "range": "stddev: 0.0005356100264874504",
            "extra": "mean: 27.50955714060657 usec\nrounds: 10749"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 17741.234831657224,
            "unit": "iter/sec",
            "range": "stddev: 0.0005960874998014599",
            "extra": "mean: 56.36586232518682 usec\nrounds: 8655"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34356.50848083271,
            "unit": "iter/sec",
            "range": "stddev: 0.0005830013873669578",
            "extra": "mean: 29.10656653477736 usec\nrounds: 13546"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 18076.953901196423,
            "unit": "iter/sec",
            "range": "stddev: 0.0008904824125866706",
            "extra": "mean: 55.319054607635806 usec\nrounds: 8458"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 15340.245560973175,
            "unit": "iter/sec",
            "range": "stddev: 0.0006066383982167065",
            "extra": "mean: 65.18800471773939 usec\nrounds: 8233"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18678.49506668395,
            "unit": "iter/sec",
            "range": "stddev: 0.0005682176808142102",
            "extra": "mean: 53.53750376729538 usec\nrounds: 8629"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27043.669175214567,
            "unit": "iter/sec",
            "range": "stddev: 0.0006569789913767375",
            "extra": "mean: 36.97723091940855 usec\nrounds: 12777"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15686.980435728587,
            "unit": "iter/sec",
            "range": "stddev: 0.0008317509163655478",
            "extra": "mean: 63.74713120202567 usec\nrounds: 7986"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 19153.213395600393,
            "unit": "iter/sec",
            "range": "stddev: 0.0007700908237088731",
            "extra": "mean: 52.21056014703548 usec\nrounds: 5383"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60486.32704429547,
            "unit": "iter/sec",
            "range": "stddev: 0.000644320501789937",
            "extra": "mean: 16.532661989339807 usec\nrounds: 8703"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 55691.58451790795,
            "unit": "iter/sec",
            "range": "stddev: 0.0006217617730499102",
            "extra": "mean: 17.95603426723196 usec\nrounds: 9932"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 62220.62437443285,
            "unit": "iter/sec",
            "range": "stddev: 0.0005380116602304685",
            "extra": "mean: 16.071841291436975 usec\nrounds: 9776"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 46499.16141921655,
            "unit": "iter/sec",
            "range": "stddev: 0.0007392636083899547",
            "extra": "mean: 21.50576417893707 usec\nrounds: 8342"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 52368.0947777634,
            "unit": "iter/sec",
            "range": "stddev: 0.0006869705062467386",
            "extra": "mean: 19.09559635964876 usec\nrounds: 8076"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 50574.56764036803,
            "unit": "iter/sec",
            "range": "stddev: 0.0007427402979546694",
            "extra": "mean: 19.772783963491793 usec\nrounds: 8311"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 41177.519336988335,
            "unit": "iter/sec",
            "range": "stddev: 0.000685833379802228",
            "extra": "mean: 24.28509575373412 usec\nrounds: 6962"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 40360.813628173586,
            "unit": "iter/sec",
            "range": "stddev: 0.0006453400009699814",
            "extra": "mean: 24.776507461236037 usec\nrounds: 7585"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 39542.67773912352,
            "unit": "iter/sec",
            "range": "stddev: 0.0007357349758674174",
            "extra": "mean: 25.289132076419808 usec\nrounds: 6684"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "committer": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "distinct": true,
          "id": "eb3bdc98f6ffc8c46c26e9c99f449cd729bda457",
          "message": "Fixed formatting of docs headers",
          "timestamp": "2026-03-13T15:17:15+02:00",
          "tree_id": "572f4722b83516e8278a77070b7b8ee0137a0dfc",
          "url": "https://github.com/amsdal/amsdal-glue/commit/eb3bdc98f6ffc8c46c26e9c99f449cd729bda457"
        },
        "date": 1773407900423,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49217.02367506696,
            "unit": "iter/sec",
            "range": "stddev: 0.000020069528124109095",
            "extra": "mean: 20.31817296799672 usec\nrounds: 932"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2206.88846989513,
            "unit": "iter/sec",
            "range": "stddev: 0.00003252005352875555",
            "extra": "mean: 453.1266593855191 usec\nrounds: 1836"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 220.25262990596917,
            "unit": "iter/sec",
            "range": "stddev: 0.0028233194570322856",
            "extra": "mean: 4.540240906212664 msec\nrounds: 221"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 21.277777029155423,
            "unit": "iter/sec",
            "range": "stddev: 0.009907693886332959",
            "extra": "mean: 46.99739068746567 msec\nrounds: 13"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12729.515231358293,
            "unit": "iter/sec",
            "range": "stddev: 0.0007993302053643426",
            "extra": "mean: 78.55758697994784 usec\nrounds: 5537"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22611.592303150584,
            "unit": "iter/sec",
            "range": "stddev: 0.0005333302090714039",
            "extra": "mean: 44.22510306187792 usec\nrounds: 5933"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 34775.93539144013,
            "unit": "iter/sec",
            "range": "stddev: 0.0006507607777871047",
            "extra": "mean: 28.75551696148318 usec\nrounds: 6492"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35509.18711272086,
            "unit": "iter/sec",
            "range": "stddev: 0.0005567167549811587",
            "extra": "mean: 28.16172605769842 usec\nrounds: 11288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 17257.700098779267,
            "unit": "iter/sec",
            "range": "stddev: 0.0006400604222993463",
            "extra": "mean: 57.94514879017601 usec\nrounds: 8046"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 35664.5734159497,
            "unit": "iter/sec",
            "range": "stddev: 0.0005343429031975896",
            "extra": "mean: 28.03902876776835 usec\nrounds: 13778"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 18014.754352898744,
            "unit": "iter/sec",
            "range": "stddev: 0.0008649798045086306",
            "extra": "mean: 55.51005472573044 usec\nrounds: 8592"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14624.755008539985,
            "unit": "iter/sec",
            "range": "stddev: 0.000698462541041921",
            "extra": "mean: 68.37721380057714 usec\nrounds: 7053"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18356.81354435143,
            "unit": "iter/sec",
            "range": "stddev: 0.0005638928010976348",
            "extra": "mean: 54.47568542241416 usec\nrounds: 8649"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27427.680302580662,
            "unit": "iter/sec",
            "range": "stddev: 0.0006221153948907878",
            "extra": "mean: 36.459517865457634 usec\nrounds: 12306"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 16860.82523253498,
            "unit": "iter/sec",
            "range": "stddev: 0.0007084165450687453",
            "extra": "mean: 59.309078067565785 usec\nrounds: 8459"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15651.270528411653,
            "unit": "iter/sec",
            "range": "stddev: 0.001023381440360387",
            "extra": "mean: 63.89257652819344 usec\nrounds: 5104"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60686.33768969577,
            "unit": "iter/sec",
            "range": "stddev: 0.0006356451725395101",
            "extra": "mean: 16.47817347478187 usec\nrounds: 8558"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 56490.505636261354,
            "unit": "iter/sec",
            "range": "stddev: 0.0006212591422672163",
            "extra": "mean: 17.702089735909503 usec\nrounds: 10588"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 56771.6954025885,
            "unit": "iter/sec",
            "range": "stddev: 0.000654223039956475",
            "extra": "mean: 17.614411422957172 usec\nrounds: 9081"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 63149.88329217923,
            "unit": "iter/sec",
            "range": "stddev: 0.0005832698124216237",
            "extra": "mean: 15.835342012799009 usec\nrounds: 8795"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 44709.494026985056,
            "unit": "iter/sec",
            "range": "stddev: 0.0007559002375703363",
            "extra": "mean: 22.366614111008182 usec\nrounds: 4650"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 60799.75329154403,
            "unit": "iter/sec",
            "range": "stddev: 0.0004940288092355455",
            "extra": "mean: 16.447435159890343 usec\nrounds: 9163"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 32569.4242965609,
            "unit": "iter/sec",
            "range": "stddev: 0.0008227072362327735",
            "extra": "mean: 30.70364372715034 usec\nrounds: 6892"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41829.974396031284,
            "unit": "iter/sec",
            "range": "stddev: 0.0006082030811726071",
            "extra": "mean: 23.906301986521832 usec\nrounds: 7784"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41525.763037013356,
            "unit": "iter/sec",
            "range": "stddev: 0.0006942796966758108",
            "extra": "mean: 24.0814358813507 usec\nrounds: 8020"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "committer": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "distinct": true,
          "id": "a7dcb0a6ae28fbcfb576907e811c0cd27fbdc25a",
          "message": "Fixing missing import aliases. Fixed documentation.",
          "timestamp": "2026-03-16T13:09:29+02:00",
          "tree_id": "15d9b6b882c7a6b42e787c149902c5b4a0e3c993",
          "url": "https://github.com/amsdal/amsdal-glue/commit/a7dcb0a6ae28fbcfb576907e811c0cd27fbdc25a"
        },
        "date": 1773665437416,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 48499.362696287,
            "unit": "iter/sec",
            "range": "stddev: 0.000023660440402142343",
            "extra": "mean: 20.61882763825591 usec\nrounds: 541"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2223.154909240301,
            "unit": "iter/sec",
            "range": "stddev: 0.00003143116664480011",
            "extra": "mean: 449.8112101156825 usec\nrounds: 1749"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 222.77722103052318,
            "unit": "iter/sec",
            "range": "stddev: 0.0025795107338490784",
            "extra": "mean: 4.488789272862811 msec\nrounds: 215"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.44356628940534,
            "unit": "iter/sec",
            "range": "stddev: 0.012360865525028691",
            "extra": "mean: 48.91514454198921 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12798.86475973828,
            "unit": "iter/sec",
            "range": "stddev: 0.0007713084236449121",
            "extra": "mean: 78.13192957126368 usec\nrounds: 5469"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17744.634004541986,
            "unit": "iter/sec",
            "range": "stddev: 0.0010799241989945597",
            "extra": "mean: 56.355064846309936 usec\nrounds: 6599"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 28301.269457031733,
            "unit": "iter/sec",
            "range": "stddev: 0.0008590242507811713",
            "extra": "mean: 35.334104059121636 usec\nrounds: 6421"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40835.458250148185,
            "unit": "iter/sec",
            "range": "stddev: 0.00047076088425150576",
            "extra": "mean: 24.488521565602145 usec\nrounds: 12561"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16155.293802627633,
            "unit": "iter/sec",
            "range": "stddev: 0.0007685572605310186",
            "extra": "mean: 61.899214722876266 usec\nrounds: 7562"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37011.875233171326,
            "unit": "iter/sec",
            "range": "stddev: 0.0005229381037018634",
            "extra": "mean: 27.018355425119484 usec\nrounds: 16618"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 17526.009897230484,
            "unit": "iter/sec",
            "range": "stddev: 0.0010230783841380952",
            "extra": "mean: 57.05805290900945 usec\nrounds: 4673"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 15600.225653518068,
            "unit": "iter/sec",
            "range": "stddev: 0.0005436254890592722",
            "extra": "mean: 64.101636874367 usec\nrounds: 7954"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18851.02905791331,
            "unit": "iter/sec",
            "range": "stddev: 0.0006079164776969214",
            "extra": "mean: 53.047501912380675 usec\nrounds: 8536"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27771.585300312046,
            "unit": "iter/sec",
            "range": "stddev: 0.0005984026291749262",
            "extra": "mean: 36.00802724030176 usec\nrounds: 12963"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 16066.478079753015,
            "unit": "iter/sec",
            "range": "stddev: 0.0008004275769487787",
            "extra": "mean: 62.24139447588084 usec\nrounds: 8576"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17793.348302181264,
            "unit": "iter/sec",
            "range": "stddev: 0.0009581417292314123",
            "extra": "mean: 56.20077699920094 usec\nrounds: 4495"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 63680.034897850215,
            "unit": "iter/sec",
            "range": "stddev: 0.0006117865067860343",
            "extra": "mean: 15.703508982118336 usec\nrounds: 9633"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 52884.5099372279,
            "unit": "iter/sec",
            "range": "stddev: 0.0006967056427109493",
            "extra": "mean: 18.90912861227164 usec\nrounds: 10114"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 56063.000011905635,
            "unit": "iter/sec",
            "range": "stddev: 0.0006686614694853396",
            "extra": "mean: 17.837076142690158 usec\nrounds: 8315"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 64030.97543839473,
            "unit": "iter/sec",
            "range": "stddev: 0.0005918196180433023",
            "extra": "mean: 15.617441295457333 usec\nrounds: 9259"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 47012.35029530989,
            "unit": "iter/sec",
            "range": "stddev: 0.000668546234612803",
            "extra": "mean: 21.271006314690958 usec\nrounds: 8782"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 47543.804476709396,
            "unit": "iter/sec",
            "range": "stddev: 0.0007266225824428523",
            "extra": "mean: 21.033234740183165 usec\nrounds: 5367"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 42963.36963924179,
            "unit": "iter/sec",
            "range": "stddev: 0.0006500329973369177",
            "extra": "mean: 23.27564174776976 usec\nrounds: 7194"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 40581.760608792654,
            "unit": "iter/sec",
            "range": "stddev: 0.0007038473279370348",
            "extra": "mean: 24.64161201974403 usec\nrounds: 7647"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 39616.781245185324,
            "unit": "iter/sec",
            "range": "stddev: 0.0007299902135687215",
            "extra": "mean: 25.24182855268009 usec\nrounds: 6144"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ec0a26fc7d0e7d2238f06d674682280b81e8e289",
          "message": "Merge pull request #113 from amsdal/release/09-04-26\n\nRelease amsdal-glue-core v0.1.9: added metadata field to DataMutation",
          "timestamp": "2026-04-09T18:25:40+03:00",
          "tree_id": "15d255638f949ad57674b6f65ae688aa8bc74ade",
          "url": "https://github.com/amsdal/amsdal-glue/commit/ec0a26fc7d0e7d2238f06d674682280b81e8e289"
        },
        "date": 1775749724604,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47787.45911946469,
            "unit": "iter/sec",
            "range": "stddev: 0.000023349983215047556",
            "extra": "mean: 20.925992267136085 usec\nrounds: 557"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2200.547360720122,
            "unit": "iter/sec",
            "range": "stddev: 0.00003487271365915589",
            "extra": "mean: 454.43239161767156 usec\nrounds: 1660"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 222.78785939474926,
            "unit": "iter/sec",
            "range": "stddev: 0.0024614495836709723",
            "extra": "mean: 4.488574928260065 msec\nrounds: 222"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.713796328709904,
            "unit": "iter/sec",
            "range": "stddev: 0.012135397333443676",
            "extra": "mean: 48.27700263780096 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11773.501219069094,
            "unit": "iter/sec",
            "range": "stddev: 0.0009736446785532191",
            "extra": "mean: 84.93650116418537 usec\nrounds: 5890"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 18426.562443194674,
            "unit": "iter/sec",
            "range": "stddev: 0.0010807478107218774",
            "extra": "mean: 54.26948206334174 usec\nrounds: 4345"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 34968.15440033118,
            "unit": "iter/sec",
            "range": "stddev: 0.0006696920697449117",
            "extra": "mean: 28.597448654325582 usec\nrounds: 6831"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35214.17048708427,
            "unit": "iter/sec",
            "range": "stddev: 0.0005822265415669367",
            "extra": "mean: 28.397658844946427 usec\nrounds: 12358"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 17268.43745592833,
            "unit": "iter/sec",
            "range": "stddev: 0.0006541346250523122",
            "extra": "mean: 57.90911902435593 usec\nrounds: 8188"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38771.848570863665,
            "unit": "iter/sec",
            "range": "stddev: 0.00046499557984434523",
            "extra": "mean: 25.791909255301324 usec\nrounds: 12676"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 19299.541570031728,
            "unit": "iter/sec",
            "range": "stddev: 0.0007055153991936369",
            "extra": "mean: 51.81470224934239 usec\nrounds: 9083"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 15306.663687132876,
            "unit": "iter/sec",
            "range": "stddev: 0.0006291029920575858",
            "extra": "mean: 65.33102317003427 usec\nrounds: 8399"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18516.82517482493,
            "unit": "iter/sec",
            "range": "stddev: 0.0005659928477185194",
            "extra": "mean: 54.00493824176609 usec\nrounds: 7886"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 28205.235240371687,
            "unit": "iter/sec",
            "range": "stddev: 0.0005428949340710514",
            "extra": "mean: 35.45441090910121 usec\nrounds: 12672"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15970.844979890044,
            "unit": "iter/sec",
            "range": "stddev: 0.0007682577731001474",
            "extra": "mean: 62.614094699382946 usec\nrounds: 8411"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 19093.54872177857,
            "unit": "iter/sec",
            "range": "stddev: 0.000747118837271032",
            "extra": "mean: 52.37371085760372 usec\nrounds: 5353"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 53534.080873473016,
            "unit": "iter/sec",
            "range": "stddev: 0.0006728855463415211",
            "extra": "mean: 18.67968934338267 usec\nrounds: 10250"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 60022.847880650654,
            "unit": "iter/sec",
            "range": "stddev: 0.0005532697843428334",
            "extra": "mean: 16.660322449018057 usec\nrounds: 10784"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 61252.52154132179,
            "unit": "iter/sec",
            "range": "stddev: 0.0005685052818771832",
            "extra": "mean: 16.325858508949484 usec\nrounds: 10185"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 66058.1329819436,
            "unit": "iter/sec",
            "range": "stddev: 0.000560271345981535",
            "extra": "mean: 15.13818139960663 usec\nrounds: 10054"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 44699.16821987538,
            "unit": "iter/sec",
            "range": "stddev: 0.0007367783165139433",
            "extra": "mean: 22.37178094860728 usec\nrounds: 8441"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 55970.915533322834,
            "unit": "iter/sec",
            "range": "stddev: 0.0006322259898058214",
            "extra": "mean: 17.86642205994719 usec\nrounds: 9126"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 41015.84667719657,
            "unit": "iter/sec",
            "range": "stddev: 0.0007136497814495484",
            "extra": "mean: 24.380820609902617 usec\nrounds: 7111"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 42948.21993388763,
            "unit": "iter/sec",
            "range": "stddev: 0.0005749192699410475",
            "extra": "mean: 23.283852079069884 usec\nrounds: 7633"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 42981.07944857222,
            "unit": "iter/sec",
            "range": "stddev: 0.0006198279604383333",
            "extra": "mean: 23.266051314428278 usec\nrounds: 7518"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1f9d9c6c614289e6880c5f86dfdc71f953ac135",
          "message": "Merge pull request #114 from amsdal/feature/unique-violation-error\n\nRelease amsdal-glue-core v0.1.10 + amsdal-glue-connections v0.1.24",
          "timestamp": "2026-05-07T17:11:22+03:00",
          "tree_id": "0f35bfe788fd92fa3de5c258f16318795945111c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b1f9d9c6c614289e6880c5f86dfdc71f953ac135"
        },
        "date": 1778163151096,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 50694.5633007898,
            "unit": "iter/sec",
            "range": "stddev: 0.000013357122282834875",
            "extra": "mean: 19.725981148444383 usec\nrounds: 838"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2222.4522329875726,
            "unit": "iter/sec",
            "range": "stddev: 0.000028358046134096047",
            "extra": "mean: 449.9534276404814 usec\nrounds: 1786"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 220.11566350850498,
            "unit": "iter/sec",
            "range": "stddev: 0.0028514651005587806",
            "extra": "mean: 4.543066059273702 msec\nrounds: 216"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.21962415513688,
            "unit": "iter/sec",
            "range": "stddev: 0.012873690364673819",
            "extra": "mean: 49.45690346800763 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11893.888593879183,
            "unit": "iter/sec",
            "range": "stddev: 0.0008490080447181886",
            "extra": "mean: 84.07679222038608 usec\nrounds: 4634"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17498.870315236883,
            "unit": "iter/sec",
            "range": "stddev: 0.001069557811010499",
            "extra": "mean: 57.146546147568436 usec\nrounds: 6295"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 30772.523671422656,
            "unit": "iter/sec",
            "range": "stddev: 0.000813293491199375",
            "extra": "mean: 32.49652224424688 usec\nrounds: 5499"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39112.84293951551,
            "unit": "iter/sec",
            "range": "stddev: 0.0004904549656165141",
            "extra": "mean: 25.567049716800437 usec\nrounds: 11135"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 14978.500431405337,
            "unit": "iter/sec",
            "range": "stddev: 0.0008730177273247624",
            "extra": "mean: 66.7623574589153 usec\nrounds: 6794"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34877.90789326388,
            "unit": "iter/sec",
            "range": "stddev: 0.0005840011773321545",
            "extra": "mean: 28.671444487446855 usec\nrounds: 15467"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 19325.84826739887,
            "unit": "iter/sec",
            "range": "stddev: 0.0007715427737083673",
            "extra": "mean: 51.7441711309986 usec\nrounds: 7577"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14815.881194299973,
            "unit": "iter/sec",
            "range": "stddev: 0.0006760341950842099",
            "extra": "mean: 67.49514165817719 usec\nrounds: 7966"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16909.803253720016,
            "unit": "iter/sec",
            "range": "stddev: 0.0007536342939520827",
            "extra": "mean: 59.137293615761514 usec\nrounds: 8463"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34865.847215613205,
            "unit": "iter/sec",
            "range": "stddev: 0.000009203450116951746",
            "extra": "mean: 28.681362417953576 usec\nrounds: 5666"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15147.031760564587,
            "unit": "iter/sec",
            "range": "stddev: 0.0008981703677755326",
            "extra": "mean: 66.01953543158915 usec\nrounds: 7798"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17486.014468944577,
            "unit": "iter/sec",
            "range": "stddev: 0.0009901998646775528",
            "extra": "mean: 57.18856070810275 usec\nrounds: 3896"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 65758.10921230356,
            "unit": "iter/sec",
            "range": "stddev: 0.0005837963671158757",
            "extra": "mean: 15.207249903908377 usec\nrounds: 9766"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 49149.00334459726,
            "unit": "iter/sec",
            "range": "stddev: 0.0007750162623304045",
            "extra": "mean: 20.346292537993566 usec\nrounds: 9488"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 55136.83256905364,
            "unit": "iter/sec",
            "range": "stddev: 0.0006652675709076486",
            "extra": "mean: 18.136696531263294 usec\nrounds: 8749"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 61464.50054183405,
            "unit": "iter/sec",
            "range": "stddev: 0.0006525764853155438",
            "extra": "mean: 16.26955382675531 usec\nrounds: 9960"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 42064.43838580835,
            "unit": "iter/sec",
            "range": "stddev: 0.0008136841975142433",
            "extra": "mean: 23.77305007208604 usec\nrounds: 8481"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 52877.88665819992,
            "unit": "iter/sec",
            "range": "stddev: 0.0006974502857127398",
            "extra": "mean: 18.911497096394022 usec\nrounds: 8595"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 41397.79379940479,
            "unit": "iter/sec",
            "range": "stddev: 0.0006981882693928511",
            "extra": "mean: 24.15587663549302 usec\nrounds: 7067"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 39403.382424722964,
            "unit": "iter/sec",
            "range": "stddev: 0.0007003164355278763",
            "extra": "mean: 25.378531954976726 usec\nrounds: 7493"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41979.07564299988,
            "unit": "iter/sec",
            "range": "stddev: 0.0006965992889064808",
            "extra": "mean: 23.821391602431643 usec\nrounds: 8010"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4db983337dfd46f235a2bb28d2d76ea899b149cb",
          "message": "Merge pull request #115 from amsdal/feature/prefetch-related\n\nprefetch_related changes",
          "timestamp": "2026-05-20T08:45:18+03:00",
          "tree_id": "886c9236a4cb8a921e00e88412b20f3b116dde52",
          "url": "https://github.com/amsdal/amsdal-glue/commit/4db983337dfd46f235a2bb28d2d76ea899b149cb"
        },
        "date": 1779255948360,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 50516.798454647374,
            "unit": "iter/sec",
            "range": "stddev: 0.000015106733182468746",
            "extra": "mean: 19.795395404912153 usec\nrounds: 514"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2235.2504759372046,
            "unit": "iter/sec",
            "range": "stddev: 0.000029506650251500677",
            "extra": "mean: 447.3771556096934 usec\nrounds: 1831"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 225.56441833371716,
            "unit": "iter/sec",
            "range": "stddev: 0.0026780961439748585",
            "extra": "mean: 4.433323337905732 msec\nrounds: 227"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 21.02425735116594,
            "unit": "iter/sec",
            "range": "stddev: 0.012011296705638221",
            "extra": "mean: 47.56410575161377 msec\nrounds: 24"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12078.045628021795,
            "unit": "iter/sec",
            "range": "stddev: 0.000919955058410502",
            "extra": "mean: 82.79485198167654 usec\nrounds: 5850"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 19046.149779374253,
            "unit": "iter/sec",
            "range": "stddev: 0.0009977185466343219",
            "extra": "mean: 52.50404998300156 usec\nrounds: 5175"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29706.21471708869,
            "unit": "iter/sec",
            "range": "stddev: 0.0008318653052080283",
            "extra": "mean: 33.66298969840623 usec\nrounds: 4006"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 41436.429454214864,
            "unit": "iter/sec",
            "range": "stddev: 0.0003970531283658412",
            "extra": "mean: 24.133353504914048 usec\nrounds: 12238"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16439.326634713565,
            "unit": "iter/sec",
            "range": "stddev: 0.0007254875129956721",
            "extra": "mean: 60.82974213118819 usec\nrounds: 8367"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36153.549935141455,
            "unit": "iter/sec",
            "range": "stddev: 0.0005715359438912548",
            "extra": "mean: 27.65980109267207 usec\nrounds: 16063"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 19601.425207870612,
            "unit": "iter/sec",
            "range": "stddev: 0.0008097740043415205",
            "extra": "mean: 51.016698499988024 usec\nrounds: 8119"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14386.107965909672,
            "unit": "iter/sec",
            "range": "stddev: 0.0007344772516464854",
            "extra": "mean: 69.51150390151874 usec\nrounds: 7966"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18663.974844505774,
            "unit": "iter/sec",
            "range": "stddev: 0.0006326153572500728",
            "extra": "mean: 53.5791549405338 usec\nrounds: 8031"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27398.57322323344,
            "unit": "iter/sec",
            "range": "stddev: 0.0006514366639069559",
            "extra": "mean: 36.49825090716841 usec\nrounds: 12816"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 17466.672770875393,
            "unit": "iter/sec",
            "range": "stddev: 0.0006834580343706617",
            "extra": "mean: 57.251888388694084 usec\nrounds: 9117"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 18851.61406390293,
            "unit": "iter/sec",
            "range": "stddev: 0.0007730600257894842",
            "extra": "mean: 53.04585573469807 usec\nrounds: 5344"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 51735.34150884761,
            "unit": "iter/sec",
            "range": "stddev: 0.0007370335002256667",
            "extra": "mean: 19.329146591773892 usec\nrounds: 10177"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 74266.97324972099,
            "unit": "iter/sec",
            "range": "stddev: 0.00047296417275620385",
            "extra": "mean: 13.464935438226666 usec\nrounds: 10762"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 46354.055960780024,
            "unit": "iter/sec",
            "range": "stddev: 0.0007498775181038937",
            "extra": "mean: 21.573085230041055 usec\nrounds: 8671"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 71570.16856211363,
            "unit": "iter/sec",
            "range": "stddev: 0.0004707731791588472",
            "extra": "mean: 13.97230186948812 usec\nrounds: 10411"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 57000.81177132862,
            "unit": "iter/sec",
            "range": "stddev: 0.0006016596165459841",
            "extra": "mean: 17.543609800009893 usec\nrounds: 7975"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 48057.919915117265,
            "unit": "iter/sec",
            "range": "stddev: 0.0006687249828419438",
            "extra": "mean: 20.808224778897195 usec\nrounds: 8581"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 45167.79876958204,
            "unit": "iter/sec",
            "range": "stddev: 0.0005919357455236458",
            "extra": "mean: 22.139666471270314 usec\nrounds: 7864"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 43323.71934507837,
            "unit": "iter/sec",
            "range": "stddev: 0.000583599546988773",
            "extra": "mean: 23.082044088479243 usec\nrounds: 8250"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 44531.56487938513,
            "unit": "iter/sec",
            "range": "stddev: 0.0005909526935218736",
            "extra": "mean: 22.45598156517799 usec\nrounds: 7521"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0f9e7d096e095b6ccd05ddf8e64606ce4ee5fd5f",
          "message": "Merge pull request #116 from amsdal/feature/release\n\nUpdate versions and changelogs",
          "timestamp": "2026-05-20T10:58:18+03:00",
          "tree_id": "a0d1e0e2a049d938710bc102b628f8be63760ba6",
          "url": "https://github.com/amsdal/amsdal-glue/commit/0f9e7d096e095b6ccd05ddf8e64606ce4ee5fd5f"
        },
        "date": 1779263963879,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49310.36575217446,
            "unit": "iter/sec",
            "range": "stddev: 0.000016080943210932778",
            "extra": "mean: 20.27971167413015 usec\nrounds: 504"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2235.6838868519176,
            "unit": "iter/sec",
            "range": "stddev: 0.00009716604857826016",
            "extra": "mean: 447.29042682689237 usec\nrounds: 1837"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 220.0692435997502,
            "unit": "iter/sec",
            "range": "stddev: 0.0029907105090960793",
            "extra": "mean: 4.544024342714354 msec\nrounds: 215"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.747856555876414,
            "unit": "iter/sec",
            "range": "stddev: 0.01258461824831479",
            "extra": "mean: 48.19774984017662 msec\nrounds: 23"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11497.02723510539,
            "unit": "iter/sec",
            "range": "stddev: 0.0010171724890209088",
            "extra": "mean: 86.97900592481577 usec\nrounds: 5668"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21610.00316229554,
            "unit": "iter/sec",
            "range": "stddev: 0.00002507398102750306",
            "extra": "mean: 46.2748659724756 usec\nrounds: 3919"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29218.105719230927,
            "unit": "iter/sec",
            "range": "stddev: 0.0010326265443608865",
            "extra": "mean: 34.22535360811617 usec\nrounds: 6260"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34425.18031415999,
            "unit": "iter/sec",
            "range": "stddev: 0.000639426281850252",
            "extra": "mean: 29.048504346937975 usec\nrounds: 5673"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 17576.915530198694,
            "unit": "iter/sec",
            "range": "stddev: 0.0005320178745168321",
            "extra": "mean: 56.89280342059513 usec\nrounds: 7802"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 32364.139446478737,
            "unit": "iter/sec",
            "range": "stddev: 0.0006488744473730822",
            "extra": "mean: 30.8983960983644 usec\nrounds: 15108"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23498.631669117905,
            "unit": "iter/sec",
            "range": "stddev: 0.000010249439822758639",
            "extra": "mean: 42.55566937177063 usec\nrounds: 5456"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 14571.083841160738,
            "unit": "iter/sec",
            "range": "stddev: 0.0008924056200227032",
            "extra": "mean: 68.6290746042636 usec\nrounds: 8173"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 16598.05219906588,
            "unit": "iter/sec",
            "range": "stddev: 0.0007833495566691198",
            "extra": "mean: 60.248033203334465 usec\nrounds: 6811"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 30122.659243930804,
            "unit": "iter/sec",
            "range": "stddev: 0.0005033186086299852",
            "extra": "mean: 33.19760024844031 usec\nrounds: 13672"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 15620.916368479213,
            "unit": "iter/sec",
            "range": "stddev: 0.0008292108950044518",
            "extra": "mean: 64.01673092737745 usec\nrounds: 8042"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 18887.30066025552,
            "unit": "iter/sec",
            "range": "stddev: 0.0008463724168873953",
            "extra": "mean: 52.94562828156256 usec\nrounds: 5270"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 48802.29827369647,
            "unit": "iter/sec",
            "range": "stddev: 0.0007620847499082829",
            "extra": "mean: 20.49083824683276 usec\nrounds: 8710"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 72581.05981324226,
            "unit": "iter/sec",
            "range": "stddev: 0.00048087514705141284",
            "extra": "mean: 13.777699066024827 usec\nrounds: 10309"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 59058.54175612418,
            "unit": "iter/sec",
            "range": "stddev: 0.0005786018515496812",
            "extra": "mean: 16.93235170162838 usec\nrounds: 8101"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 53808.77353716261,
            "unit": "iter/sec",
            "range": "stddev: 0.0006636291483191403",
            "extra": "mean: 18.584329919903446 usec\nrounds: 5503"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 59435.39035698277,
            "unit": "iter/sec",
            "range": "stddev: 0.0005309851633197062",
            "extra": "mean: 16.82499255062964 usec\nrounds: 8343"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 55781.52224058238,
            "unit": "iter/sec",
            "range": "stddev: 0.0005818553787689072",
            "extra": "mean: 17.927083375155302 usec\nrounds: 7145"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 46022.8913904691,
            "unit": "iter/sec",
            "range": "stddev: 0.0004947665671956803",
            "extra": "mean: 21.728317578219137 usec\nrounds: 7286"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41588.1652893952,
            "unit": "iter/sec",
            "range": "stddev: 0.0006277368553355021",
            "extra": "mean: 24.045302144045188 usec\nrounds: 8106"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41907.568101183475,
            "unit": "iter/sec",
            "range": "stddev: 0.0006941374401581517",
            "extra": "mean: 23.86203841715549 usec\nrounds: 7714"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2e242b5a865e2393ede155d4d75eeb45b22bcefa",
          "message": "Merge pull request #117 from amsdal/feature/decimal-schema\n\nDecimal Schema",
          "timestamp": "2026-06-15T23:29:14+03:00",
          "tree_id": "eea49c86740a09334a7792453cdea036d3614329",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2e242b5a865e2393ede155d4d75eeb45b22bcefa"
        },
        "date": 1781555383338,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 49190.6895210383,
            "unit": "iter/sec",
            "range": "stddev: 0.000016407938224332332",
            "extra": "mean: 20.329050268187668 usec\nrounds: 528"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2114.5492397827934,
            "unit": "iter/sec",
            "range": "stddev: 0.0009201655304060615",
            "extra": "mean: 472.9140287613828 usec\nrounds: 1747"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 234.7137870662756,
            "unit": "iter/sec",
            "range": "stddev: 0.0000691755577796408",
            "extra": "mean: 4.260508138440254 msec\nrounds: 227"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 21.611324673959864,
            "unit": "iter/sec",
            "range": "stddev: 0.010804947832621151",
            "extra": "mean: 46.272036309043564 msec\nrounds: 12"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12813.661791628429,
            "unit": "iter/sec",
            "range": "stddev: 0.0007825362628286242",
            "extra": "mean: 78.04170394549759 usec\nrounds: 5705"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 14992.865507157136,
            "unit": "iter/sec",
            "range": "stddev: 0.0013383974295666247",
            "extra": "mean: 66.69839061269712 usec\nrounds: 4171"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31204.901261720195,
            "unit": "iter/sec",
            "range": "stddev: 0.0007822180457833776",
            "extra": "mean: 32.046247851029875 usec\nrounds: 5562"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40029.773701941216,
            "unit": "iter/sec",
            "range": "stddev: 0.0004656375934105262",
            "extra": "mean: 24.98140527713015 usec\nrounds: 11096"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16100.255287081163,
            "unit": "iter/sec",
            "range": "stddev: 0.0008489555536748578",
            "extra": "mean: 62.110816391986 usec\nrounds: 4755"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34733.078205937614,
            "unit": "iter/sec",
            "range": "stddev: 0.0005982190751238314",
            "extra": "mean: 28.790998427229816 usec\nrounds: 13190"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 19632.648983073002,
            "unit": "iter/sec",
            "range": "stddev: 0.0008262562045103808",
            "extra": "mean: 50.93556151603312 usec\nrounds: 8341"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 15043.598138770592,
            "unit": "iter/sec",
            "range": "stddev: 0.0006705493424834805",
            "extra": "mean: 66.47345872812068 usec\nrounds: 6523"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17394.15995620508,
            "unit": "iter/sec",
            "range": "stddev: 0.0007261417302356588",
            "extra": "mean: 57.490560194789204 usec\nrounds: 8436"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27183.646050486896,
            "unit": "iter/sec",
            "range": "stddev: 0.0007235205487988744",
            "extra": "mean: 36.78682389193663 usec\nrounds: 13214"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 16608.59651177807,
            "unit": "iter/sec",
            "range": "stddev: 0.0007618600112711849",
            "extra": "mean: 60.209783487174555 usec\nrounds: 8396"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 18868.681788163958,
            "unit": "iter/sec",
            "range": "stddev: 0.0008895399640525458",
            "extra": "mean: 52.99787294241642 usec\nrounds: 5128"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 46509.41157877378,
            "unit": "iter/sec",
            "range": "stddev: 0.0008292514639076803",
            "extra": "mean: 21.501024546532545 usec\nrounds: 9044"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 66679.93159372853,
            "unit": "iter/sec",
            "range": "stddev: 0.0006167527703248593",
            "extra": "mean: 14.99701598515217 usec\nrounds: 10417"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 53894.47699280282,
            "unit": "iter/sec",
            "range": "stddev: 0.0007493980970758311",
            "extra": "mean: 18.554776960421048 usec\nrounds: 8363"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48503.27228632406,
            "unit": "iter/sec",
            "range": "stddev: 0.0008111628551549225",
            "extra": "mean: 20.617165664551646 usec\nrounds: 5319"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 57610.10706433539,
            "unit": "iter/sec",
            "range": "stddev: 0.0005762714109245531",
            "extra": "mean: 17.358065293703795 usec\nrounds: 8353"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 44137.0730250959,
            "unit": "iter/sec",
            "range": "stddev: 0.000772089698234411",
            "extra": "mean: 22.656690429639728 usec\nrounds: 9023"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 40086.375531601596,
            "unit": "iter/sec",
            "range": "stddev: 0.0007788391867645085",
            "extra": "mean: 24.946131615507678 usec\nrounds: 7095"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38758.707290120175,
            "unit": "iter/sec",
            "range": "stddev: 0.0007129894034643111",
            "extra": "mean: 25.800654095986992 usec\nrounds: 6823"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 42190.04560938616,
            "unit": "iter/sec",
            "range": "stddev: 0.0006757336989986999",
            "extra": "mean: 23.702273499735842 usec\nrounds: 7158"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d0ed590b9d1787078d37a8afcf3dc6a5340928cc",
          "message": "Merge pull request #118 from amsdal/feature/handle-fk-conflict-on-deletion\n\nHandle FK references properly on error",
          "timestamp": "2026-07-03T14:01:52+03:00",
          "tree_id": "b68f8440db67e523b41756b523372f637fa99cd0",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d0ed590b9d1787078d37a8afcf3dc6a5340928cc"
        },
        "date": 1783078024883,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 47165.32500588847,
            "unit": "iter/sec",
            "range": "stddev: 0.00001757311355535067",
            "extra": "mean: 21.202016521144557 usec\nrounds: 555"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 2208.6746216991287,
            "unit": "iter/sec",
            "range": "stddev: 0.000027492371802773777",
            "extra": "mean: 452.76021654593114 usec\nrounds: 1870"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 227.00888483713484,
            "unit": "iter/sec",
            "range": "stddev: 0.00008809197891362634",
            "extra": "mean: 4.405113926344511 msec\nrounds: 209"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 20.939644027046278,
            "unit": "iter/sec",
            "range": "stddev: 0.011702622666853417",
            "extra": "mean: 47.756303722659744 msec\nrounds: 12"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12344.204194872733,
            "unit": "iter/sec",
            "range": "stddev: 0.000827059898213291",
            "extra": "mean: 81.00967743350829 usec\nrounds: 5710"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 16775.604044089418,
            "unit": "iter/sec",
            "range": "stddev: 0.0011708716278158954",
            "extra": "mean: 59.610372143489634 usec\nrounds: 5958"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29683.1547104675,
            "unit": "iter/sec",
            "range": "stddev: 0.0009539849748327245",
            "extra": "mean: 33.68914152670433 usec\nrounds: 5885"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 31310.583257801063,
            "unit": "iter/sec",
            "range": "stddev: 0.0008103355737408891",
            "extra": "mean: 31.938082780711184 usec\nrounds: 10076"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 16014.182141947651,
            "unit": "iter/sec",
            "range": "stddev: 0.0008636883708817725",
            "extra": "mean: 62.44465006930286 usec\nrounds: 6752"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31890.00560596928,
            "unit": "iter/sec",
            "range": "stddev: 0.0007403880916539015",
            "extra": "mean: 31.357786899003138 usec\nrounds: 13126"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23293.167112998606,
            "unit": "iter/sec",
            "range": "stddev: 0.000011092609514588822",
            "extra": "mean: 42.93104476299216 usec\nrounds: 4651"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 12866.09107325915,
            "unit": "iter/sec",
            "range": "stddev: 0.0010727084717108554",
            "extra": "mean: 77.72368424147078 usec\nrounds: 7725"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 17802.07626614214,
            "unit": "iter/sec",
            "range": "stddev: 0.0007892613993126037",
            "extra": "mean: 56.173223002190205 usec\nrounds: 8606"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 26881.773307835563,
            "unit": "iter/sec",
            "range": "stddev: 0.0007396194987334601",
            "extra": "mean: 37.199926825828776 usec\nrounds: 9362"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 16328.971871356174,
            "unit": "iter/sec",
            "range": "stddev: 0.0007631385277430022",
            "extra": "mean: 61.24084283311015 usec\nrounds: 7103"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15527.050874499459,
            "unit": "iter/sec",
            "range": "stddev: 0.0010986709552244368",
            "extra": "mean: 64.4037305012203 usec\nrounds: 4919"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 57005.57227800087,
            "unit": "iter/sec",
            "range": "stddev: 0.0007482026453579037",
            "extra": "mean: 17.542144741978355 usec\nrounds: 9205"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 55677.69822670186,
            "unit": "iter/sec",
            "range": "stddev: 0.0007541248968206824",
            "extra": "mean: 17.960512590307133 usec\nrounds: 8482"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 38430.774626608,
            "unit": "iter/sec",
            "range": "stddev: 0.0009580180087866558",
            "extra": "mean: 26.020812999893014 usec\nrounds: 8213"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 55635.83113510221,
            "unit": "iter/sec",
            "range": "stddev: 0.000767479490573954",
            "extra": "mean: 17.97402824039186 usec\nrounds: 9009"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 48307.038674430325,
            "unit": "iter/sec",
            "range": "stddev: 0.0007987396586393297",
            "extra": "mean: 20.700917039017664 usec\nrounds: 7620"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 42342.87267914661,
            "unit": "iter/sec",
            "range": "stddev: 0.0008694143301444386",
            "extra": "mean: 23.616725477685616 usec\nrounds: 4987"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38388.2560960915,
            "unit": "iter/sec",
            "range": "stddev: 0.0007682629490834267",
            "extra": "mean: 26.049633447709937 usec\nrounds: 6283"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41147.80986200403,
            "unit": "iter/sec",
            "range": "stddev: 0.0006513858923888448",
            "extra": "mean: 24.30263003920901 usec\nrounds: 8162"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 32730.75314527478,
            "unit": "iter/sec",
            "range": "stddev: 0.0009384178487465653",
            "extra": "mean: 30.552306436748353 usec\nrounds: 4294"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "committer": {
            "email": "emil.temirov@gmail.com",
            "name": "Emil Temirov",
            "username": "emiltem"
          },
          "distinct": true,
          "id": "2efd8d4bb62d54901f9037532e8bed7902b7a6bc",
          "message": "Cross-compile the x86_64 macOS wheel on macos-14\n\nmacos-13 Intel runners are effectively unavailable; build both macOS\nwheels on the arm64 macos-14 runner (x86_64 via cross-compilation).",
          "timestamp": "2026-07-23T10:32:15+03:00",
          "tree_id": "f12d3804963b112fe719704d7818b0c70152510c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2efd8d4bb62d54901f9037532e8bed7902b7a6bc"
        },
        "date": 1784799065125,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 57370.308360547904,
            "unit": "iter/sec",
            "range": "stddev: 0.00001084884816506461",
            "extra": "mean: 17.43061922755281 usec\nrounds: 2646"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8667.89673464543,
            "unit": "iter/sec",
            "range": "stddev: 0.0008886405676705116",
            "extra": "mean: 115.36824106395012 usec\nrounds: 3845"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 983.0523904297257,
            "unit": "iter/sec",
            "range": "stddev: 0.0003595802406447886",
            "extra": "mean: 1.017239782676146 msec\nrounds: 658"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 91.92576455471392,
            "unit": "iter/sec",
            "range": "stddev: 0.0019197755822109655",
            "extra": "mean: 10.878343028681618 msec\nrounds: 70"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12986.70508978611,
            "unit": "iter/sec",
            "range": "stddev: 0.001293305743908706",
            "extra": "mean: 77.00182556593883 usec\nrounds: 6052"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22162.726304320055,
            "unit": "iter/sec",
            "range": "stddev: 0.0010285915454363059",
            "extra": "mean: 45.12080266068511 usec\nrounds: 6283"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 34627.87340977374,
            "unit": "iter/sec",
            "range": "stddev: 0.0008834428505338341",
            "extra": "mean: 28.87846990100609 usec\nrounds: 6111"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 33721.97739361857,
            "unit": "iter/sec",
            "range": "stddev: 0.0007430692697187064",
            "extra": "mean: 29.654251538322796 usec\nrounds: 10359"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24582.87616208855,
            "unit": "iter/sec",
            "range": "stddev: 0.0007806858841786662",
            "extra": "mean: 40.678722595616755 usec\nrounds: 8210"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36073.15621137271,
            "unit": "iter/sec",
            "range": "stddev: 0.0007707027267510131",
            "extra": "mean: 27.721444559506885 usec\nrounds: 13970"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 28932.326603069116,
            "unit": "iter/sec",
            "range": "stddev: 0.0007966741534991095",
            "extra": "mean: 34.56341460952265 usec\nrounds: 8964"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 20339.932950639126,
            "unit": "iter/sec",
            "range": "stddev: 0.000898994118852953",
            "extra": "mean: 49.164370523088564 usec\nrounds: 8170"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 25090.295720518225,
            "unit": "iter/sec",
            "range": "stddev: 0.0007444958605000049",
            "extra": "mean: 39.856046781554056 usec\nrounds: 8767"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35382.24964104428,
            "unit": "iter/sec",
            "range": "stddev: 0.0006127575132164126",
            "extra": "mean: 28.26275915593494 usec\nrounds: 11816"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 20195.720782984536,
            "unit": "iter/sec",
            "range": "stddev: 0.0010538935615497934",
            "extra": "mean: 49.51543996600153 usec\nrounds: 8172"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15847.130110268437,
            "unit": "iter/sec",
            "range": "stddev: 0.0011182071806574876",
            "extra": "mean: 63.102908415703084 usec\nrounds: 3552"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 46877.28955851769,
            "unit": "iter/sec",
            "range": "stddev: 0.0007630653244494438",
            "extra": "mean: 21.332291380705442 usec\nrounds: 7211"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 53136.400967074296,
            "unit": "iter/sec",
            "range": "stddev: 0.0006709654471108532",
            "extra": "mean: 18.8194906278964 usec\nrounds: 9424"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 46292.117551516014,
            "unit": "iter/sec",
            "range": "stddev: 0.000743753843312189",
            "extra": "mean: 21.601949811156373 usec\nrounds: 8192"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 38982.58639594143,
            "unit": "iter/sec",
            "range": "stddev: 0.0009345399101418267",
            "extra": "mean: 25.6524795415861 usec\nrounds: 9474"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18396.03540290799,
            "unit": "iter/sec",
            "range": "stddev: 0.0012277158543685376",
            "extra": "mean: 54.35953878638019 usec\nrounds: 6671"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 41225.38603321976,
            "unit": "iter/sec",
            "range": "stddev: 0.001054442946526489",
            "extra": "mean: 24.256898387663167 usec\nrounds: 8273"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 50629.52823829068,
            "unit": "iter/sec",
            "range": "stddev: 0.0007185187711696878",
            "extra": "mean: 19.75131972973251 usec\nrounds: 8355"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 39936.11776390148,
            "unit": "iter/sec",
            "range": "stddev: 0.0008114417153762994",
            "extra": "mean: 25.039990264249138 usec\nrounds: 6225"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 49649.82218340172,
            "unit": "iter/sec",
            "range": "stddev: 0.0007290198403129415",
            "extra": "mean: 20.141059041583173 usec\nrounds: 8942"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c46eb109ab938e0059dfc639269d314f63d3136e",
          "message": "Merge pull request #120 from amsdal/feature/fix-for-ilike\n\nFix for postgres ILIKE",
          "timestamp": "2026-08-19T14:00:24+03:00",
          "tree_id": "90f12e5dae73db81cc6159aa6451532d7ab5d9b8",
          "url": "https://github.com/amsdal/amsdal-glue/commit/c46eb109ab938e0059dfc639269d314f63d3136e"
        },
        "date": 1787137363403,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 57046.08826313556,
            "unit": "iter/sec",
            "range": "stddev: 0.000010734708173594465",
            "extra": "mean: 17.529685740892806 usec\nrounds: 2848"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8201.638820719023,
            "unit": "iter/sec",
            "range": "stddev: 0.0011698848133682095",
            "extra": "mean: 121.92685167673986 usec\nrounds: 3510"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1047.3376775385061,
            "unit": "iter/sec",
            "range": "stddev: 0.00023394980232550555",
            "extra": "mean: 954.8018957460206 usec\nrounds: 598"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 83.35245239026922,
            "unit": "iter/sec",
            "range": "stddev: 0.0013556163335261438",
            "extra": "mean: 11.997247487306595 msec\nrounds: 60"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10618.792463148775,
            "unit": "iter/sec",
            "range": "stddev: 0.0017564405691778335",
            "extra": "mean: 94.17266638088823 usec\nrounds: 5116"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20944.078594995313,
            "unit": "iter/sec",
            "range": "stddev: 0.0012623878412770326",
            "extra": "mean: 47.74619210218943 usec\nrounds: 6559"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 26888.77218078607,
            "unit": "iter/sec",
            "range": "stddev: 0.0013712547313569372",
            "extra": "mean: 37.190244064568 usec\nrounds: 5152"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35622.42732334499,
            "unit": "iter/sec",
            "range": "stddev: 0.0008692741324976675",
            "extra": "mean: 28.072202686329987 usec\nrounds: 9077"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22828.036609595594,
            "unit": "iter/sec",
            "range": "stddev: 0.0010615112391395309",
            "extra": "mean: 43.805782209918895 usec\nrounds: 7523"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 31991.451594859456,
            "unit": "iter/sec",
            "range": "stddev: 0.0010380466306693591",
            "extra": "mean: 31.25835028257001 usec\nrounds: 12805"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21751.49747812099,
            "unit": "iter/sec",
            "range": "stddev: 0.0013108756354797777",
            "extra": "mean: 45.973846214765786 usec\nrounds: 8773"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21907.006262579453,
            "unit": "iter/sec",
            "range": "stddev: 0.0010241800006183979",
            "extra": "mean: 45.647496879030626 usec\nrounds: 8494"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 31701.45206338594,
            "unit": "iter/sec",
            "range": "stddev: 0.000011529814866521924",
            "extra": "mean: 31.54429639375935 usec\nrounds: 7645"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 25932.862433210423,
            "unit": "iter/sec",
            "range": "stddev: 0.0012272075384294574",
            "extra": "mean: 38.561111507666396 usec\nrounds: 11035"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22011.750203742442,
            "unit": "iter/sec",
            "range": "stddev: 0.0010801961009794354",
            "extra": "mean: 45.430281133663776 usec\nrounds: 7920"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 10837.763472556479,
            "unit": "iter/sec",
            "range": "stddev: 0.002009924147715093",
            "extra": "mean: 92.26995980602571 usec\nrounds: 2610"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 48450.78716673803,
            "unit": "iter/sec",
            "range": "stddev: 0.0008022954687186331",
            "extra": "mean: 20.63949955154723 usec\nrounds: 8927"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 30785.086428237068,
            "unit": "iter/sec",
            "range": "stddev: 0.0013095237501018315",
            "extra": "mean: 32.48326108588631 usec\nrounds: 8176"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 39126.750756573085,
            "unit": "iter/sec",
            "range": "stddev: 0.0010485321531632486",
            "extra": "mean: 25.55796176946805 usec\nrounds: 7335"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 45206.05866450627,
            "unit": "iter/sec",
            "range": "stddev: 0.0009674647554338773",
            "extra": "mean: 22.120928688374114 usec\nrounds: 9572"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 14046.469323598318,
            "unit": "iter/sec",
            "range": "stddev: 0.001692760307373536",
            "extra": "mean: 71.19226739206145 usec\nrounds: 6328"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 32414.927515689058,
            "unit": "iter/sec",
            "range": "stddev: 0.0014529983573838186",
            "extra": "mean: 30.849984147457764 usec\nrounds: 6373"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 43763.17747722011,
            "unit": "iter/sec",
            "range": "stddev: 0.0009768218029199832",
            "extra": "mean: 22.850260370616972 usec\nrounds: 8025"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 32983.48217933131,
            "unit": "iter/sec",
            "range": "stddev: 0.0011559352842469468",
            "extra": "mean: 30.318205778364955 usec\nrounds: 5455"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 47519.74497760679,
            "unit": "iter/sec",
            "range": "stddev: 0.0007956251810544183",
            "extra": "mean: 21.043883978570175 usec\nrounds: 8023"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d39dab2fc55c4a6039a3aa272456b536689b58cc",
          "message": "Merge pull request #121 from amsdal/feature/optimize-ci\n\nOptimize CI",
          "timestamp": "2026-08-24T17:15:25+03:00",
          "tree_id": "a60f1d54ede7c4f900255c00aa84c602d67fc0dd",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d39dab2fc55c4a6039a3aa272456b536689b58cc"
        },
        "date": 1787580990649,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 57189.49590432916,
            "unit": "iter/sec",
            "range": "stddev: 0.000011503923742407895",
            "extra": "mean: 17.485728527365833 usec\nrounds: 2841"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8040.4481681783745,
            "unit": "iter/sec",
            "range": "stddev: 0.0011975292345405993",
            "extra": "mean: 124.37117671595634 usec\nrounds: 2314"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1042.7860591119927,
            "unit": "iter/sec",
            "range": "stddev: 0.00020886968285093686",
            "extra": "mean: 958.9694753414442 usec\nrounds: 595"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 92.25091023636782,
            "unit": "iter/sec",
            "range": "stddev: 0.0009520924679085235",
            "extra": "mean: 10.84000144212965 msec\nrounds: 63"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12613.764164887443,
            "unit": "iter/sec",
            "range": "stddev: 0.001470309115682308",
            "extra": "mean: 79.27847603046756 usec\nrounds: 4257"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 19066.013979793584,
            "unit": "iter/sec",
            "range": "stddev: 0.0012028353680809617",
            "extra": "mean: 52.44934788466081 usec\nrounds: 6568"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29764.669918389893,
            "unit": "iter/sec",
            "range": "stddev: 0.0011661365561830936",
            "extra": "mean: 33.59687853894718 usec\nrounds: 5251"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 37647.80744128969,
            "unit": "iter/sec",
            "range": "stddev: 0.0006414457589252577",
            "extra": "mean: 26.56197181096035 usec\nrounds: 9782"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24200.593129683915,
            "unit": "iter/sec",
            "range": "stddev: 0.0008771547775568028",
            "extra": "mean: 41.32130128552188 usec\nrounds: 7777"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 35742.345700781174,
            "unit": "iter/sec",
            "range": "stddev: 0.0007952537467627054",
            "extra": "mean: 27.978018241207497 usec\nrounds: 12962"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 27246.550644728493,
            "unit": "iter/sec",
            "range": "stddev: 0.0009541309717639654",
            "extra": "mean: 36.701893499809835 usec\nrounds: 7775"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 28698.943109560052,
            "unit": "iter/sec",
            "range": "stddev: 0.0000120873316489015",
            "extra": "mean: 34.84448873892101 usec\nrounds: 4899"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 20936.971785468246,
            "unit": "iter/sec",
            "range": "stddev: 0.0010398146552047544",
            "extra": "mean: 47.76239898713869 usec\nrounds: 7812"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 34133.33676268896,
            "unit": "iter/sec",
            "range": "stddev: 0.0007343281960619436",
            "extra": "mean: 29.29687205656075 usec\nrounds: 10125"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 23711.749604246004,
            "unit": "iter/sec",
            "range": "stddev: 0.0008730150796442838",
            "extra": "mean: 42.17318488471776 usec\nrounds: 7896"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15901.668394758437,
            "unit": "iter/sec",
            "range": "stddev: 0.0012021063736906508",
            "extra": "mean: 62.88648305165409 usec\nrounds: 3922"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 50017.4577839599,
            "unit": "iter/sec",
            "range": "stddev: 0.0007138064477395662",
            "extra": "mean: 19.993019323758798 usec\nrounds: 7703"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 37213.68393303984,
            "unit": "iter/sec",
            "range": "stddev: 0.0009893002776932241",
            "extra": "mean: 26.871835688166275 usec\nrounds: 8510"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 43680.935787289825,
            "unit": "iter/sec",
            "range": "stddev: 0.0009056656279583407",
            "extra": "mean: 22.8932824349193 usec\nrounds: 8386"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 51831.9932166917,
            "unit": "iter/sec",
            "range": "stddev: 0.0007370647510035371",
            "extra": "mean: 19.293103312067213 usec\nrounds: 9614"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 15403.837047526788,
            "unit": "iter/sec",
            "range": "stddev: 0.0015561633370148118",
            "extra": "mean: 64.91888981392194 usec\nrounds: 6826"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 80338.94167877651,
            "unit": "iter/sec",
            "range": "stddev: 0.000007677291021522535",
            "extra": "mean: 12.447263793918937 usec\nrounds: 8678"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 32479.537076120847,
            "unit": "iter/sec",
            "range": "stddev: 0.001351086358872099",
            "extra": "mean: 30.788616157192898 usec\nrounds: 8725"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 42680.65200836563,
            "unit": "iter/sec",
            "range": "stddev: 0.0008030683035425032",
            "extra": "mean: 23.42982013967347 usec\nrounds: 8257"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 49469.72230520877,
            "unit": "iter/sec",
            "range": "stddev: 0.0007865876723112285",
            "extra": "mean: 20.214384746904226 usec\nrounds: 9193"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b4e4ddbecf3f940bb212a7a75d4159f4cf393db1",
          "message": "Merge pull request #122 from amsdal/feature/release-0.2.0\n\nFeature/release 0.2.0",
          "timestamp": "2026-08-25T13:51:22+03:00",
          "tree_id": "94f79c32ec269a34db52797149461a517fe0b00f",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b4e4ddbecf3f940bb212a7a75d4159f4cf393db1"
        },
        "date": 1787655214551,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 56307.90061268223,
            "unit": "iter/sec",
            "range": "stddev: 0.000011715026393978254",
            "extra": "mean: 17.75949714194761 usec\nrounds: 2612"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8252.484677931052,
            "unit": "iter/sec",
            "range": "stddev: 0.0009742815612185349",
            "extra": "mean: 121.17562637519563 usec\nrounds: 3505"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1061.7450462798017,
            "unit": "iter/sec",
            "range": "stddev: 0.00017600085763086495",
            "extra": "mean: 941.8456940334713 usec\nrounds: 573"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 89.9409137306258,
            "unit": "iter/sec",
            "range": "stddev: 0.002120104478149551",
            "extra": "mean: 11.118410504423082 msec\nrounds: 64"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13299.887568046031,
            "unit": "iter/sec",
            "range": "stddev: 0.0013033092177475777",
            "extra": "mean: 75.18860553397265 usec\nrounds: 4666"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 5426.786151247761,
            "unit": "iter/sec",
            "range": "stddev: 0.003379803430580396",
            "extra": "mean: 184.27112698554993 usec\nrounds: 500"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 56628.28401096975,
            "unit": "iter/sec",
            "range": "stddev: 0.0000050299241369489465",
            "extra": "mean: 17.65902000149404 usec\nrounds: 254"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 40748.467035381225,
            "unit": "iter/sec",
            "range": "stddev: 0.0005529278247722422",
            "extra": "mean: 24.54080049518713 usec\nrounds: 10643"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 30194.505215575842,
            "unit": "iter/sec",
            "range": "stddev: 0.000011433964960409675",
            "extra": "mean: 33.11860859651212 usec\nrounds: 1159"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36974.259285177104,
            "unit": "iter/sec",
            "range": "stddev: 0.0007255650266349162",
            "extra": "mean: 27.045842684423913 usec\nrounds: 14355"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 25882.85611817332,
            "unit": "iter/sec",
            "range": "stddev: 0.000878075281602841",
            "extra": "mean: 38.63561252414731 usec\nrounds: 9693"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21783.970436173033,
            "unit": "iter/sec",
            "range": "stddev: 0.0009456509146487228",
            "extra": "mean: 45.90531386048273 usec\nrounds: 8168"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 24630.043128470086,
            "unit": "iter/sec",
            "range": "stddev: 0.0007590422515631135",
            "extra": "mean: 40.60082212540225 usec\nrounds: 7455"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 29395.24277373109,
            "unit": "iter/sec",
            "range": "stddev: 0.0007390629221156562",
            "extra": "mean: 34.01911008857681 usec\nrounds: 11690"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 23874.983932267634,
            "unit": "iter/sec",
            "range": "stddev: 0.0008309686418579353",
            "extra": "mean: 41.88484494217712 usec\nrounds: 8719"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21936.2843424212,
            "unit": "iter/sec",
            "range": "stddev: 0.000018312643958701576",
            "extra": "mean: 45.58657174525054 usec\nrounds: 460"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 40830.60367449696,
            "unit": "iter/sec",
            "range": "stddev: 0.0008832072620951338",
            "extra": "mean: 24.49143314098503 usec\nrounds: 9788"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 48096.47507313246,
            "unit": "iter/sec",
            "range": "stddev: 0.0008183556233361592",
            "extra": "mean: 20.79154446307059 usec\nrounds: 8566"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 45357.054921644725,
            "unit": "iter/sec",
            "range": "stddev: 0.0007825622829834862",
            "extra": "mean: 22.047286838343478 usec\nrounds: 8278"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 50447.691953765214,
            "unit": "iter/sec",
            "range": "stddev: 0.0007567400024293437",
            "extra": "mean: 19.822512413778806 usec\nrounds: 9285"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 15926.95282902049,
            "unit": "iter/sec",
            "range": "stddev: 0.0014500339066083336",
            "extra": "mean: 62.78664919368008 usec\nrounds: 7125"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 78604.93197566399,
            "unit": "iter/sec",
            "range": "stddev: 0.000007867472220907865",
            "extra": "mean: 12.721848042685146 usec\nrounds: 8944"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 31661.508459302244,
            "unit": "iter/sec",
            "range": "stddev: 0.0013571632218030956",
            "extra": "mean: 31.584092125155745 usec\nrounds: 8781"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41008.923436268306,
            "unit": "iter/sec",
            "range": "stddev: 0.0008806759277787206",
            "extra": "mean: 24.384936648095465 usec\nrounds: 8397"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 45050.59411571594,
            "unit": "iter/sec",
            "range": "stddev: 0.0008477359388103117",
            "extra": "mean: 22.19726553286784 usec\nrounds: 7841"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ef0e6f46054a6c238ac4f51c55a790084354058a",
          "message": "Merge pull request #123 from amsdal/feature/fix-for-connection-pool\n\nFix for connection pool",
          "timestamp": "2026-08-31T10:53:32+03:00",
          "tree_id": "0624cc535de205849349d392efbf7d6ab67369b0",
          "url": "https://github.com/amsdal/amsdal-glue/commit/ef0e6f46054a6c238ac4f51c55a790084354058a"
        },
        "date": 1788162867995,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 58920.36748279307,
            "unit": "iter/sec",
            "range": "stddev: 0.000011167306735170697",
            "extra": "mean: 16.972059793958973 usec\nrounds: 2567"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9035.962365710457,
            "unit": "iter/sec",
            "range": "stddev: 0.000747715633607643",
            "extra": "mean: 110.66889828965934 usec\nrounds: 3788"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1053.3868419628625,
            "unit": "iter/sec",
            "range": "stddev: 0.0001984747508408541",
            "extra": "mean: 949.3188638436167 usec\nrounds: 646"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 94.21877738993463,
            "unit": "iter/sec",
            "range": "stddev: 0.0018552024191263064",
            "extra": "mean: 10.613595587866648 msec\nrounds: 70"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12542.636741090762,
            "unit": "iter/sec",
            "range": "stddev: 0.0014370541370537255",
            "extra": "mean: 79.72805245358924 usec\nrounds: 5809"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21503.257758335385,
            "unit": "iter/sec",
            "range": "stddev: 0.0011886501893734588",
            "extra": "mean: 46.50458136336883 usec\nrounds: 6071"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31889.970828068963,
            "unit": "iter/sec",
            "range": "stddev: 0.0009945395576568187",
            "extra": "mean: 31.357821096525385 usec\nrounds: 5372"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35954.85849723456,
            "unit": "iter/sec",
            "range": "stddev: 0.0007202540943384117",
            "extra": "mean: 27.812652915235756 usec\nrounds: 7196"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 25055.920003761872,
            "unit": "iter/sec",
            "range": "stddev: 0.0007056769074539017",
            "extra": "mean: 39.91072767832357 usec\nrounds: 6741"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 39216.57509824097,
            "unit": "iter/sec",
            "range": "stddev: 0.0006341614743179691",
            "extra": "mean: 25.499422055467925 usec\nrounds: 14761"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23317.15508501504,
            "unit": "iter/sec",
            "range": "stddev: 0.0011196244392706778",
            "extra": "mean: 42.88687862451359 usec\nrounds: 8305"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 23801.25479641563,
            "unit": "iter/sec",
            "range": "stddev: 0.0007108582812583045",
            "extra": "mean: 42.01459160676671 usec\nrounds: 9114"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 24383.805771039708,
            "unit": "iter/sec",
            "range": "stddev: 0.0008175268615042785",
            "extra": "mean: 41.01082535637999 usec\nrounds: 6793"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 31188.76907062692,
            "unit": "iter/sec",
            "range": "stddev: 0.0007492577221095316",
            "extra": "mean: 32.06282356753168 usec\nrounds: 11985"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 31151.774278592387,
            "unit": "iter/sec",
            "range": "stddev: 0.000009361005380738217",
            "extra": "mean: 32.10090029084487 usec\nrounds: 5301"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14618.879339843174,
            "unit": "iter/sec",
            "range": "stddev: 0.001500930980940081",
            "extra": "mean: 68.40469619819214 usec\nrounds: 3466"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 43559.46457379256,
            "unit": "iter/sec",
            "range": "stddev: 0.0007630132735803375",
            "extra": "mean: 22.957123320603152 usec\nrounds: 9204"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 84446.93741779325,
            "unit": "iter/sec",
            "range": "stddev: 0.000008988498211893562",
            "extra": "mean: 11.841755670221579 usec\nrounds: 5314"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 42107.83704079956,
            "unit": "iter/sec",
            "range": "stddev: 0.0008822385629262678",
            "extra": "mean: 23.748548257918586 usec\nrounds: 6846"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 54503.75835103634,
            "unit": "iter/sec",
            "range": "stddev: 0.000606052499350091",
            "extra": "mean: 18.347358608912995 usec\nrounds: 8434"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17050.060566533608,
            "unit": "iter/sec",
            "range": "stddev: 0.001256869916217725",
            "extra": "mean: 58.6508180482849 usec\nrounds: 6795"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 44401.90177387571,
            "unit": "iter/sec",
            "range": "stddev: 0.0009598143819940023",
            "extra": "mean: 22.521557862378764 usec\nrounds: 9019"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38411.13425281067,
            "unit": "iter/sec",
            "range": "stddev: 0.0009663842795474882",
            "extra": "mean: 26.03411795700427 usec\nrounds: 9098"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 69011.71991100645,
            "unit": "iter/sec",
            "range": "stddev: 0.000008602227452098297",
            "extra": "mean: 14.490292392213126 usec\nrounds: 6670"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36022.266125172435,
            "unit": "iter/sec",
            "range": "stddev: 0.0011144033327600508",
            "extra": "mean: 27.760607745363302 usec\nrounds: 9650"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "53b25acf1276381f885d4ec19bbd7cf9059badfd",
          "message": "Merge pull request #124 from amsdal/feature/python-3.14-glue-support\n\nAMS-41: Add Python 3.13/3.14 support across all glue libraries",
          "timestamp": "2026-09-09T20:54:15+03:00",
          "tree_id": "dcb415500fa408b90e60f7790bee4ed40c2460be",
          "url": "https://github.com/amsdal/amsdal-glue/commit/53b25acf1276381f885d4ec19bbd7cf9059badfd"
        },
        "date": 1788976608645,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 59595.79080283834,
            "unit": "iter/sec",
            "range": "stddev: 0.000011287609053661151",
            "extra": "mean: 16.779708541972624 usec\nrounds: 2605"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9181.139699140633,
            "unit": "iter/sec",
            "range": "stddev: 0.0007268184123359261",
            "extra": "mean: 108.91893956189354 usec\nrounds: 3840"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1025.0416908554196,
            "unit": "iter/sec",
            "range": "stddev: 0.0002900475932158913",
            "extra": "mean: 975.5700757551415 usec\nrounds: 647"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 92.86931131583867,
            "unit": "iter/sec",
            "range": "stddev: 0.0020350424735267165",
            "extra": "mean: 10.767819700946271 msec\nrounds: 71"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12825.648766105287,
            "unit": "iter/sec",
            "range": "stddev: 0.001423157250753172",
            "extra": "mean: 77.96876541970563 usec\nrounds: 5968"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22665.339110163084,
            "unit": "iter/sec",
            "range": "stddev: 0.0010471121198642555",
            "extra": "mean: 44.12023112204848 usec\nrounds: 6071"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 35696.730418354025,
            "unit": "iter/sec",
            "range": "stddev: 0.000841965433296388",
            "extra": "mean: 28.013770120689667 usec\nrounds: 5810"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35471.659413946785,
            "unit": "iter/sec",
            "range": "stddev: 0.000699061652145953",
            "extra": "mean: 28.191520118362966 usec\nrounds: 10342"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 25390.447372208095,
            "unit": "iter/sec",
            "range": "stddev: 0.0007370350894047911",
            "extra": "mean: 39.38489091352447 usec\nrounds: 8421"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38350.827034417256,
            "unit": "iter/sec",
            "range": "stddev: 0.0006864340130956165",
            "extra": "mean: 26.075056976022136 usec\nrounds: 14127"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 29396.463364126528,
            "unit": "iter/sec",
            "range": "stddev: 0.0008037541305829857",
            "extra": "mean: 34.01769755814684 usec\nrounds: 9251"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21180.122798981025,
            "unit": "iter/sec",
            "range": "stddev: 0.0008824925578861708",
            "extra": "mean: 47.214079422056514 usec\nrounds: 9305"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 25964.88672646264,
            "unit": "iter/sec",
            "range": "stddev: 0.0007440757056160178",
            "extra": "mean: 38.51355141791663 usec\nrounds: 9207"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 29515.534751629497,
            "unit": "iter/sec",
            "range": "stddev: 0.0009075291040259009",
            "extra": "mean: 33.88046357333207 usec\nrounds: 5919"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 26022.36975873955,
            "unit": "iter/sec",
            "range": "stddev: 0.0006430440197744652",
            "extra": "mean: 38.4284755489708 usec\nrounds: 9318"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16516.039875157316,
            "unit": "iter/sec",
            "range": "stddev: 0.0010742975402985274",
            "extra": "mean: 60.547201844926214 usec\nrounds: 4194"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 53945.87949280982,
            "unit": "iter/sec",
            "range": "stddev: 0.0006920416977386449",
            "extra": "mean: 18.537096983158555 usec\nrounds: 9658"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 42000.78403675537,
            "unit": "iter/sec",
            "range": "stddev: 0.0008528071036583589",
            "extra": "mean: 23.809079352539904 usec\nrounds: 9693"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 77636.19632551864,
            "unit": "iter/sec",
            "range": "stddev: 0.0000063641621591686185",
            "extra": "mean: 12.88058981930449 usec\nrounds: 1771"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 49123.55277538625,
            "unit": "iter/sec",
            "range": "stddev: 0.0008443859115841246",
            "extra": "mean: 20.356833809892066 usec\nrounds: 9545"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17659.38580804021,
            "unit": "iter/sec",
            "range": "stddev: 0.0011922062058010016",
            "extra": "mean: 56.627110980536266 usec\nrounds: 6737"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 45076.65641063967,
            "unit": "iter/sec",
            "range": "stddev: 0.0009436367837900017",
            "extra": "mean: 22.184431580066462 usec\nrounds: 8772"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 53520.648726185915,
            "unit": "iter/sec",
            "range": "stddev: 0.0006603875700909485",
            "extra": "mean: 18.684377409475093 usec\nrounds: 8730"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 43266.66876506692,
            "unit": "iter/sec",
            "range": "stddev: 0.0007689819327032819",
            "extra": "mean: 23.11247961866179 usec\nrounds: 7684"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 43942.66862138799,
            "unit": "iter/sec",
            "range": "stddev: 0.0008114319404976335",
            "extra": "mean: 22.756924678745506 usec\nrounds: 5824"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0a6b3006b1ce737445c15a582b593f402b077715",
          "message": "Merge pull request #125 from amsdal/feature/update-version-python-314\n\nFeature/update version python 314",
          "timestamp": "2026-09-09T21:48:51+03:00",
          "tree_id": "a2e7db98924cce004bfca8b5007f0129ae072d2c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/0a6b3006b1ce737445c15a582b593f402b077715"
        },
        "date": 1788979859065,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 55847.52154455006,
            "unit": "iter/sec",
            "range": "stddev: 0.000011539378733789875",
            "extra": "mean: 17.90589756435818 usec\nrounds: 225"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 10176.531622543167,
            "unit": "iter/sec",
            "range": "stddev: 0.000025712913809547563",
            "extra": "mean: 98.26530659864397 usec\nrounds: 3940"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 997.1913614091939,
            "unit": "iter/sec",
            "range": "stddev: 0.0022853007400004846",
            "extra": "mean: 1.00281654925975 msec\nrounds: 622"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 90.28170641024244,
            "unit": "iter/sec",
            "range": "stddev: 0.0019636830500467392",
            "extra": "mean: 11.076441061669502 msec\nrounds: 69"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14717.430861497647,
            "unit": "iter/sec",
            "range": "stddev: 0.001035482547705446",
            "extra": "mean: 67.94664159871175 usec\nrounds: 5481"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 18108.04500114958,
            "unit": "iter/sec",
            "range": "stddev: 0.0011830190866078843",
            "extra": "mean: 55.22407305352485 usec\nrounds: 7034"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 57933.688418337275,
            "unit": "iter/sec",
            "range": "stddev: 0.00000873185787840021",
            "extra": "mean: 17.26111399604031 usec\nrounds: 5307"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 32551.298938137494,
            "unit": "iter/sec",
            "range": "stddev: 0.0008981312296469655",
            "extra": "mean: 30.720740266017096 usec\nrounds: 10662"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 25793.940574017113,
            "unit": "iter/sec",
            "range": "stddev: 0.0007292767804482579",
            "extra": "mean: 38.76879521880132 usec\nrounds: 9062"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37355.49457577223,
            "unit": "iter/sec",
            "range": "stddev: 0.0007216136338526597",
            "extra": "mean: 26.76982359239257 usec\nrounds: 13710"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 30407.053108344306,
            "unit": "iter/sec",
            "range": "stddev: 0.0007522974805266281",
            "extra": "mean: 32.88710669978012 usec\nrounds: 9804"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 24078.795877547855,
            "unit": "iter/sec",
            "range": "stddev: 0.0006810244344238678",
            "extra": "mean: 41.53031592964517 usec\nrounds: 8801"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 26206.33773536992,
            "unit": "iter/sec",
            "range": "stddev: 0.0006964374291211529",
            "extra": "mean: 38.158708404735606 usec\nrounds: 8763"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32209.748342848587,
            "unit": "iter/sec",
            "range": "stddev: 0.0007236256029821655",
            "extra": "mean: 31.04650149252179 usec\nrounds: 12737"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24909.54649077773,
            "unit": "iter/sec",
            "range": "stddev: 0.0007624963885523037",
            "extra": "mean: 40.14525115381889 usec\nrounds: 8273"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15251.64606625018,
            "unit": "iter/sec",
            "range": "stddev: 0.0011207460086151905",
            "extra": "mean: 65.56669330354211 usec\nrounds: 2554"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 54042.50181227253,
            "unit": "iter/sec",
            "range": "stddev: 0.0006088583304806447",
            "extra": "mean: 18.503954599912873 usec\nrounds: 7907"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 57322.6669209715,
            "unit": "iter/sec",
            "range": "stddev: 0.0005854927973297998",
            "extra": "mean: 17.445105988851854 usec\nrounds: 9781"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 37394.88318828795,
            "unit": "iter/sec",
            "range": "stddev: 0.0008811681036653643",
            "extra": "mean: 26.74162652052886 usec\nrounds: 8460"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 86004.83114150963,
            "unit": "iter/sec",
            "range": "stddev: 0.000008259068090073156",
            "extra": "mean: 11.627253803389621 usec\nrounds: 5228"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18161.94416806828,
            "unit": "iter/sec",
            "range": "stddev: 0.0011452926071444712",
            "extra": "mean: 55.060184677704626 usec\nrounds: 7109"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 32956.51369042239,
            "unit": "iter/sec",
            "range": "stddev: 0.0012750278638149128",
            "extra": "mean: 30.34301532599953 usec\nrounds: 5037"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 55485.31523917301,
            "unit": "iter/sec",
            "range": "stddev: 0.0006051493334376467",
            "extra": "mean: 18.02278667228321 usec\nrounds: 9458"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 43869.53538675268,
            "unit": "iter/sec",
            "range": "stddev: 0.00075049134074621",
            "extra": "mean: 22.794861882717154 usec\nrounds: 7885"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 42372.55404944275,
            "unit": "iter/sec",
            "range": "stddev: 0.0008183418673298362",
            "extra": "mean: 23.600182298030514 usec\nrounds: 9507"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "07ec2a4a89ad9625060cca70af8ce59e1e48b863",
          "message": "Merge pull request #126 from amsdal/ams-58/pgvector-hnsw-ivfflat-index-support\n\nAMS-58: Fix pgvector custom index equality, hashing, and introspection",
          "timestamp": "2026-09-30T13:48:36+03:00",
          "tree_id": "fcc8d7f1831ab8a3e95efa82e218b8d45bc1d7e4",
          "url": "https://github.com/amsdal/amsdal-glue/commit/07ec2a4a89ad9625060cca70af8ce59e1e48b863"
        },
        "date": 1790765371177,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 35393.37176561584,
            "unit": "iter/sec",
            "range": "stddev: 0.0007701889815323091",
            "extra": "mean: 28.25387777751895 usec\nrounds: 4694"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9958.783576530492,
            "unit": "iter/sec",
            "range": "stddev: 0.0000300394568246048",
            "extra": "mean: 100.41387005905662 usec\nrounds: 3549"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1036.3461983690677,
            "unit": "iter/sec",
            "range": "stddev: 0.00028740207427826304",
            "extra": "mean: 964.9285167193483 usec\nrounds: 682"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 117.1239835646839,
            "unit": "iter/sec",
            "range": "stddev: 0.0015075697551239979",
            "extra": "mean: 8.53796096721498 msec\nrounds: 101"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 15096.127050513938,
            "unit": "iter/sec",
            "range": "stddev: 0.0009444580678210533",
            "extra": "mean: 66.2421557962415 usec\nrounds: 5968"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20840.04654645424,
            "unit": "iter/sec",
            "range": "stddev: 0.0010288646317679004",
            "extra": "mean: 47.984537739439055 usec\nrounds: 6698"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 35977.500383273946,
            "unit": "iter/sec",
            "range": "stddev: 0.0008710132381095618",
            "extra": "mean: 27.795149450263178 usec\nrounds: 6856"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34189.28866249382,
            "unit": "iter/sec",
            "range": "stddev: 0.0007257400621721417",
            "extra": "mean: 29.248926758076003 usec\nrounds: 10018"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 25717.431645231245,
            "unit": "iter/sec",
            "range": "stddev: 0.0007099934645123703",
            "extra": "mean: 38.88413173581542 usec\nrounds: 9172"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 38254.30448784006,
            "unit": "iter/sec",
            "range": "stddev: 0.0006666312693232659",
            "extra": "mean: 26.140849072759146 usec\nrounds: 14479"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 27332.332168277702,
            "unit": "iter/sec",
            "range": "stddev: 0.0009598489876568201",
            "extra": "mean: 36.586705951152396 usec\nrounds: 8646"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21480.029842185046,
            "unit": "iter/sec",
            "range": "stddev: 0.0008743501235998742",
            "extra": "mean: 46.55487014436454 usec\nrounds: 4819"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 26522.12864812026,
            "unit": "iter/sec",
            "range": "stddev: 0.0006073318827201169",
            "extra": "mean: 37.70436427887829 usec\nrounds: 8352"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32043.92668353612,
            "unit": "iter/sec",
            "range": "stddev: 0.0007121317080016788",
            "extra": "mean: 31.207161652688185 usec\nrounds: 12101"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24609.958889490703,
            "unit": "iter/sec",
            "range": "stddev: 0.0007794567025074137",
            "extra": "mean: 40.633956541351 usec\nrounds: 8753"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 17619.869697891278,
            "unit": "iter/sec",
            "range": "stddev: 0.0008171887476357083",
            "extra": "mean: 56.75410869353244 usec\nrounds: 3828"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 56209.88011967285,
            "unit": "iter/sec",
            "range": "stddev: 0.0006147361152343459",
            "extra": "mean: 17.79046669146001 usec\nrounds: 9697"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 42646.11897255663,
            "unit": "iter/sec",
            "range": "stddev: 0.0008776270838562681",
            "extra": "mean: 23.448792623861365 usec\nrounds: 5569"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 50241.45906659855,
            "unit": "iter/sec",
            "range": "stddev: 0.0006363703834995379",
            "extra": "mean: 19.9038805516064 usec\nrounds: 8701"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48670.961236432755,
            "unit": "iter/sec",
            "range": "stddev: 0.0007976242726670106",
            "extra": "mean: 20.54613212059284 usec\nrounds: 8207"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 15871.50222689676,
            "unit": "iter/sec",
            "range": "stddev: 0.0013779894568379204",
            "extra": "mean: 63.00600823439022 usec\nrounds: 5886"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 81604.22042195305,
            "unit": "iter/sec",
            "range": "stddev: 0.000007482562878482237",
            "extra": "mean: 12.254268159529914 usec\nrounds: 7824"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38019.55495181819,
            "unit": "iter/sec",
            "range": "stddev: 0.0010632536196924884",
            "extra": "mean: 26.30225422857501 usec\nrounds: 9589"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 42032.37193277472,
            "unit": "iter/sec",
            "range": "stddev: 0.0007780437872223188",
            "extra": "mean: 23.79118650737506 usec\nrounds: 7196"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 52534.243761659134,
            "unit": "iter/sec",
            "range": "stddev: 0.0006410006261159533",
            "extra": "mean: 19.035203105556572 usec\nrounds: 7940"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d647bb438bd946d3cc7f58fe65cae5a4ef267a65",
          "message": "Merge pull request #127 from amsdal/feature/update-version-30-09-2026\n\nUpdate changelogs",
          "timestamp": "2026-10-01T00:03:31+03:00",
          "tree_id": "e7696403086c414597ba0db83f45a7b76efd8b1c",
          "url": "https://github.com/amsdal/amsdal-glue/commit/d647bb438bd946d3cc7f58fe65cae5a4ef267a65"
        },
        "date": 1790802265343,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 38182.683140291454,
            "unit": "iter/sec",
            "range": "stddev: 0.0006600676988676869",
            "extra": "mean: 26.18988289339917 usec\nrounds: 5144"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9891.421825011748,
            "unit": "iter/sec",
            "range": "stddev: 0.000029622971852541082",
            "extra": "mean: 101.09770038027999 usec\nrounds: 4081"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1034.3966236559097,
            "unit": "iter/sec",
            "range": "stddev: 0.00041335782267587154",
            "extra": "mean: 966.7471617083006 usec\nrounds: 553"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 108.84057322897726,
            "unit": "iter/sec",
            "range": "stddev: 0.0018688563131634217",
            "extra": "mean: 9.18775021421666 msec\nrounds: 98"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12708.512013570604,
            "unit": "iter/sec",
            "range": "stddev: 0.0012638496677537996",
            "extra": "mean: 78.68741823843455 usec\nrounds: 6211"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 22352.612127353386,
            "unit": "iter/sec",
            "range": "stddev: 0.001096519570973179",
            "extra": "mean: 44.73750066893873 usec\nrounds: 6629"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 35125.28648937175,
            "unit": "iter/sec",
            "range": "stddev: 0.0009056237630940347",
            "extra": "mean: 28.469518684284076 usec\nrounds: 6362"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39812.45234227323,
            "unit": "iter/sec",
            "range": "stddev: 0.0006695731368011013",
            "extra": "mean: 25.117769470789188 usec\nrounds: 10162"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24528.791318431224,
            "unit": "iter/sec",
            "range": "stddev: 0.0007782194514905718",
            "extra": "mean: 40.76841728636617 usec\nrounds: 6964"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37554.57843238913,
            "unit": "iter/sec",
            "range": "stddev: 0.0006879097019499231",
            "extra": "mean: 26.627911741848905 usec\nrounds: 13476"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 39391.8095028776,
            "unit": "iter/sec",
            "range": "stddev: 0.000010181796575944515",
            "extra": "mean: 25.385987915253022 usec\nrounds: 3958"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 20015.41987544494,
            "unit": "iter/sec",
            "range": "stddev: 0.0010367460076991467",
            "extra": "mean: 49.96148001006001 usec\nrounds: 8228"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 25556.33979788554,
            "unit": "iter/sec",
            "range": "stddev: 0.000768247127709032",
            "extra": "mean: 39.1292339947185 usec\nrounds: 8681"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27739.751925176955,
            "unit": "iter/sec",
            "range": "stddev: 0.0010194346217992946",
            "extra": "mean: 36.049349060414166 usec\nrounds: 10621"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24004.306271731184,
            "unit": "iter/sec",
            "range": "stddev: 0.0008683503673318769",
            "extra": "mean: 41.65919184165951 usec\nrounds: 8272"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16066.731845450386,
            "unit": "iter/sec",
            "range": "stddev: 0.0011998119631829083",
            "extra": "mean: 62.240411405333184 usec\nrounds: 4019"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 85040.78074548813,
            "unit": "iter/sec",
            "range": "stddev: 0.000007751230311290126",
            "extra": "mean: 11.75906419524559 usec\nrounds: 5195"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 36785.06996978195,
            "unit": "iter/sec",
            "range": "stddev: 0.00105945060704774",
            "extra": "mean: 27.184942174134125 usec\nrounds: 9196"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 44991.40415792616,
            "unit": "iter/sec",
            "range": "stddev: 0.0008307717582952786",
            "extra": "mean: 22.226467893508264 usec\nrounds: 8585"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48357.13199423538,
            "unit": "iter/sec",
            "range": "stddev: 0.0007872972855773602",
            "extra": "mean: 20.679472887664414 usec\nrounds: 7953"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 19737.60984958842,
            "unit": "iter/sec",
            "range": "stddev: 0.0010719567816352004",
            "extra": "mean: 50.664695858341354 usec\nrounds: 6795"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 38412.167078066486,
            "unit": "iter/sec",
            "range": "stddev: 0.0011075719584199904",
            "extra": "mean: 26.033417952381146 usec\nrounds: 7031"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 38315.742032532224,
            "unit": "iter/sec",
            "range": "stddev: 0.0009308689486562442",
            "extra": "mean: 26.09893341360696 usec\nrounds: 8370"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41911.03874065743,
            "unit": "iter/sec",
            "range": "stddev: 0.0008047780566421355",
            "extra": "mean: 23.86006240952246 usec\nrounds: 7628"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 49604.50284102482,
            "unit": "iter/sec",
            "range": "stddev: 0.0007451232174059514",
            "extra": "mean: 20.15946018458957 usec\nrounds: 9109"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "54c23b6e56921f125409fee57cd90368c520c95d",
          "message": "Merge pull request #129 from amsdal/ams-62/index-author-surfaces\n\nRefuse non-btree indexes on SQLite and Elasticsearch before DDL.",
          "timestamp": "2026-10-05T14:15:49+03:00",
          "tree_id": "b50e1ecbc702015cc1747fe2fa45150335f09ba9",
          "url": "https://github.com/amsdal/amsdal-glue/commit/54c23b6e56921f125409fee57cd90368c520c95d"
        },
        "date": 1791199092772,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 40283.055791080675,
            "unit": "iter/sec",
            "range": "stddev: 0.0005933201566491326",
            "extra": "mean: 24.824333218072702 usec\nrounds: 5268"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9924.387723170354,
            "unit": "iter/sec",
            "range": "stddev: 0.000029014758524671588",
            "extra": "mean: 100.76188354323476 usec\nrounds: 4183"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 997.2168870612154,
            "unit": "iter/sec",
            "range": "stddev: 0.0028021137431332643",
            "extra": "mean: 1.0027908802737853 msec\nrounds: 676"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 91.57968324246697,
            "unit": "iter/sec",
            "range": "stddev: 0.0019962380754250694",
            "extra": "mean: 10.919452487648307 msec\nrounds: 77"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12601.956206239052,
            "unit": "iter/sec",
            "range": "stddev: 0.0013589076901892316",
            "extra": "mean: 79.35275949498333 usec\nrounds: 3780"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 23391.34481125829,
            "unit": "iter/sec",
            "range": "stddev: 0.0009508315152118382",
            "extra": "mean: 42.75085541549105 usec\nrounds: 5872"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 33537.231808706674,
            "unit": "iter/sec",
            "range": "stddev: 0.0009827829882060634",
            "extra": "mean: 29.81760706142681 usec\nrounds: 6139"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 36913.931279731085,
            "unit": "iter/sec",
            "range": "stddev: 0.0006714993103746109",
            "extra": "mean: 27.090043388282673 usec\nrounds: 7627"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22690.214217910656,
            "unit": "iter/sec",
            "range": "stddev: 0.0008741131106672504",
            "extra": "mean: 44.07186245119908 usec\nrounds: 8302"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 44678.64383459384,
            "unit": "iter/sec",
            "range": "stddev: 0.0005639790069569038",
            "extra": "mean: 22.38205805221238 usec\nrounds: 14555"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 26599.60472557028,
            "unit": "iter/sec",
            "range": "stddev: 0.0008861047507956804",
            "extra": "mean: 37.59454361510481 usec\nrounds: 9659"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 24395.209933205184,
            "unit": "iter/sec",
            "range": "stddev: 0.0006908293160109343",
            "extra": "mean: 40.99165380162868 usec\nrounds: 9578"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23399.23744413621,
            "unit": "iter/sec",
            "range": "stddev: 0.0008359930848314575",
            "extra": "mean: 42.73643542390726 usec\nrounds: 8952"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 29829.324111832448,
            "unit": "iter/sec",
            "range": "stddev: 0.0009104788374665491",
            "extra": "mean: 33.52405828073484 usec\nrounds: 12535"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 31255.588387898453,
            "unit": "iter/sec",
            "range": "stddev: 0.000009859972740176413",
            "extra": "mean: 31.994278513956253 usec\nrounds: 8587"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22537.131584546587,
            "unit": "iter/sec",
            "range": "stddev: 0.00001612154568343887",
            "extra": "mean: 44.3712189480975 usec\nrounds: 2145"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 51746.24960606774,
            "unit": "iter/sec",
            "range": "stddev: 0.0006615319810805399",
            "extra": "mean: 19.325072012228315 usec\nrounds: 7373"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 38154.4614882262,
            "unit": "iter/sec",
            "range": "stddev: 0.0009803007858485303",
            "extra": "mean: 26.2092547239484 usec\nrounds: 4736"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 47817.61718406721,
            "unit": "iter/sec",
            "range": "stddev: 0.000690052539764997",
            "extra": "mean: 20.912794465492503 usec\nrounds: 7993"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48897.2641689776,
            "unit": "iter/sec",
            "range": "stddev: 0.0007596079032361612",
            "extra": "mean: 20.451041934457354 usec\nrounds: 7694"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 15562.648547426763,
            "unit": "iter/sec",
            "range": "stddev: 0.0013996805563006177",
            "extra": "mean: 64.25641477108002 usec\nrounds: 5600"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 43035.32299276227,
            "unit": "iter/sec",
            "range": "stddev: 0.0010166099404829087",
            "extra": "mean: 23.236725797740178 usec\nrounds: 8881"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 50420.20364520199,
            "unit": "iter/sec",
            "range": "stddev: 0.00076646863945787",
            "extra": "mean: 19.83331933835139 usec\nrounds: 8973"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37570.3645312013,
            "unit": "iter/sec",
            "range": "stddev: 0.0009418346898188675",
            "extra": "mean: 26.616723379660677 usec\nrounds: 7117"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 50528.99086660933,
            "unit": "iter/sec",
            "range": "stddev: 0.0007581715580197671",
            "extra": "mean: 19.79061886749102 usec\nrounds: 9210"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b2148c05d7af73743d8cf792fea976828d2e7e52",
          "message": "Merge pull request #128 from amsdal/ams-57/datetime-storage-contract\n\nAMS-57: Store datetimes as UTC instants and reject naive values.",
          "timestamp": "2026-10-09T14:32:30+03:00",
          "tree_id": "47852b683beab684393ab9b3bbdfdd56eeacb1fd",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b2148c05d7af73743d8cf792fea976828d2e7e52"
        },
        "date": 1791545610007,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 32223.394929261445,
            "unit": "iter/sec",
            "range": "stddev: 0.0007566916488270377",
            "extra": "mean: 31.03335331970001 usec\nrounds: 4554"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9710.450572839778,
            "unit": "iter/sec",
            "range": "stddev: 0.00002863544980556094",
            "extra": "mean: 102.98183307755147 usec\nrounds: 3728"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1014.1758932057176,
            "unit": "iter/sec",
            "range": "stddev: 0.00033972831904678186",
            "extra": "mean: 986.0222538312275 usec\nrounds: 582"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 102.86665009338222,
            "unit": "iter/sec",
            "range": "stddev: 0.0019383763205766214",
            "extra": "mean: 9.721323666049212 msec\nrounds: 82"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12671.740223154113,
            "unit": "iter/sec",
            "range": "stddev: 0.0014642843372427738",
            "extra": "mean: 78.91575919247268 usec\nrounds: 5297"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 16182.470669184342,
            "unit": "iter/sec",
            "range": "stddev: 0.0016782721698070243",
            "extra": "mean: 61.79526108483927 usec\nrounds: 6140"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 57440.43035043495,
            "unit": "iter/sec",
            "range": "stddev: 0.000009403473405904472",
            "extra": "mean: 17.40934031829425 usec\nrounds: 5971"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 25398.65333826126,
            "unit": "iter/sec",
            "range": "stddev: 0.0013743559017038085",
            "extra": "mean: 39.37216618069948 usec\nrounds: 9126"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21954.40629239592,
            "unit": "iter/sec",
            "range": "stddev: 0.0010539155044169603",
            "extra": "mean: 45.548942963051466 usec\nrounds: 6198"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36378.23108532174,
            "unit": "iter/sec",
            "range": "stddev: 0.0008910639746074254",
            "extra": "mean: 27.488967169805303 usec\nrounds: 10270"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 26736.595541857016,
            "unit": "iter/sec",
            "range": "stddev: 0.0010502283545881926",
            "extra": "mean: 37.401919718404955 usec\nrounds: 8728"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18403.911654546064,
            "unit": "iter/sec",
            "range": "stddev: 0.0012361512343905276",
            "extra": "mean: 54.336274742602555 usec\nrounds: 8237"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 22857.644927958223,
            "unit": "iter/sec",
            "range": "stddev: 0.0011183568782126704",
            "extra": "mean: 43.749039026188335 usec\nrounds: 8048"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 31670.042250085742,
            "unit": "iter/sec",
            "range": "stddev: 0.0008910287027320431",
            "extra": "mean: 31.575581494441888 usec\nrounds: 10682"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21081.499319591567,
            "unit": "iter/sec",
            "range": "stddev: 0.0011794830321095982",
            "extra": "mean: 47.43495634917555 usec\nrounds: 6728"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14774.66120339091,
            "unit": "iter/sec",
            "range": "stddev: 0.0013693576754171706",
            "extra": "mean: 67.68344710134481 usec\nrounds: 3504"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 31593.680732736157,
            "unit": "iter/sec",
            "range": "stddev: 0.0012411930868609213",
            "extra": "mean: 31.651899266166808 usec\nrounds: 8138"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 41141.724498412616,
            "unit": "iter/sec",
            "range": "stddev: 0.0010864773306836298",
            "extra": "mean: 24.306224695043674 usec\nrounds: 8288"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 37599.08718725031,
            "unit": "iter/sec",
            "range": "stddev: 0.001052144562225093",
            "extra": "mean: 26.596390359686595 usec\nrounds: 6787"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 41685.73111115774,
            "unit": "iter/sec",
            "range": "stddev: 0.0010253450969416574",
            "extra": "mean: 23.98902390205018 usec\nrounds: 7549"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 15776.512886066306,
            "unit": "iter/sec",
            "range": "stddev: 0.0016263112637907805",
            "extra": "mean: 63.385363243558864 usec\nrounds: 6176"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 34009.484270367946,
            "unit": "iter/sec",
            "range": "stddev: 0.0014623260976037702",
            "extra": "mean: 29.403562607719046 usec\nrounds: 7852"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 43355.54878291166,
            "unit": "iter/sec",
            "range": "stddev: 0.0009654759470687042",
            "extra": "mean: 23.065098426205235 usec\nrounds: 8890"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 32900.592384658834,
            "unit": "iter/sec",
            "range": "stddev: 0.0012411173291759932",
            "extra": "mean: 30.394589504907778 usec\nrounds: 6411"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 39838.9222576107,
            "unit": "iter/sec",
            "range": "stddev: 0.001108605532728701",
            "extra": "mean: 25.101080635005463 usec\nrounds: 7590"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b736eb3483e8bbe239c8036707b68f4dbadee0ba",
          "message": "Merge pull request #130 from amsdal/release/core-0.2.4-connections-0.2.3\n\nBump versions",
          "timestamp": "2026-10-13T23:32:47+03:00",
          "tree_id": "3f54189f4fac24bb0826eb8115564aa44a8c9e53",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b736eb3483e8bbe239c8036707b68f4dbadee0ba"
        },
        "date": 1791923694061,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 55644.846669781924,
            "unit": "iter/sec",
            "range": "stddev: 0.000009774471220368766",
            "extra": "mean: 17.97111610234794 usec\nrounds: 236"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 10278.667899704087,
            "unit": "iter/sec",
            "range": "stddev: 0.000025298710882362572",
            "extra": "mean: 97.28887145276764 usec\nrounds: 3569"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1077.660062115035,
            "unit": "iter/sec",
            "range": "stddev: 0.00019233151253769052",
            "extra": "mean: 927.9364014264219 usec\nrounds: 805"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 95.6330658750921,
            "unit": "iter/sec",
            "range": "stddev: 0.0017968355264313743",
            "extra": "mean: 10.456634333004823 msec\nrounds: 74"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13997.10836321968,
            "unit": "iter/sec",
            "range": "stddev: 0.0012054501385055682",
            "extra": "mean: 71.44332772529707 usec\nrounds: 5248"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20880.297489536068,
            "unit": "iter/sec",
            "range": "stddev: 0.001034940834992559",
            "extra": "mean: 47.89203796072058 usec\nrounds: 6789"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 52687.46490924648,
            "unit": "iter/sec",
            "range": "stddev: 0.000006491102651631312",
            "extra": "mean: 18.97984656734743 usec\nrounds: 345"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 31780.417014911538,
            "unit": "iter/sec",
            "range": "stddev: 0.0008950319884583275",
            "extra": "mean: 31.465918132250902 usec\nrounds: 9819"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 25604.742970041814,
            "unit": "iter/sec",
            "range": "stddev: 0.0006966451794182549",
            "extra": "mean: 39.05526414266391 usec\nrounds: 8379"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 36828.306848980006,
            "unit": "iter/sec",
            "range": "stddev: 0.0007032065981344198",
            "extra": "mean: 27.153026722098573 usec\nrounds: 12008"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 30674.02204400522,
            "unit": "iter/sec",
            "range": "stddev: 0.0007464788870800579",
            "extra": "mean: 32.60087635607066 usec\nrounds: 9463"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 23266.742204461072,
            "unit": "iter/sec",
            "range": "stddev: 0.0007500278125994467",
            "extra": "mean: 42.97980315474781 usec\nrounds: 7487"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 26092.199450762775,
            "unit": "iter/sec",
            "range": "stddev: 0.0006907865782349575",
            "extra": "mean: 38.325630688476366 usec\nrounds: 7742"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33482.71710149291,
            "unit": "iter/sec",
            "range": "stddev: 0.0006633957771196932",
            "extra": "mean: 29.86615443928272 usec\nrounds: 13310"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24956.87208496749,
            "unit": "iter/sec",
            "range": "stddev: 0.000771814591584832",
            "extra": "mean: 40.06912391085818 usec\nrounds: 8922"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 11888.757481507853,
            "unit": "iter/sec",
            "range": "stddev: 0.0015731778317031318",
            "extra": "mean: 84.113079230982 usec\nrounds: 1443"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60573.4940341697,
            "unit": "iter/sec",
            "range": "stddev: 0.0004646319551406789",
            "extra": "mean: 16.508871016023885 usec\nrounds: 9786"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 43581.92520769419,
            "unit": "iter/sec",
            "range": "stddev: 0.0007844095269979329",
            "extra": "mean: 22.945292004297563 usec\nrounds: 9772"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 43759.16341424966,
            "unit": "iter/sec",
            "range": "stddev: 0.0008268094925308223",
            "extra": "mean: 22.852356443230395 usec\nrounds: 7640"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 55348.72869432722,
            "unit": "iter/sec",
            "range": "stddev: 0.0005942916289842483",
            "extra": "mean: 18.06726231279259 usec\nrounds: 9190"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18366.43329820378,
            "unit": "iter/sec",
            "range": "stddev: 0.001105942312751882",
            "extra": "mean: 54.44715279029157 usec\nrounds: 7097"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 43837.72499383729,
            "unit": "iter/sec",
            "range": "stddev: 0.000997860429775909",
            "extra": "mean: 22.81140273909242 usec\nrounds: 9137"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 49431.83371577042,
            "unit": "iter/sec",
            "range": "stddev: 0.0007421344226853569",
            "extra": "mean: 20.2298787002305 usec\nrounds: 8855"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 43450.56651996224,
            "unit": "iter/sec",
            "range": "stddev: 0.000744342509811311",
            "extra": "mean: 23.014659648697005 usec\nrounds: 7985"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41808.12592469398,
            "unit": "iter/sec",
            "range": "stddev: 0.0008291118693821422",
            "extra": "mean: 23.918795159611538 usec\nrounds: 9346"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6021189da640da9bf37b3a83eae5f8a8d4cb5b4e",
          "message": "Merge pull request #131 from amsdal/feature/ams-187-decode-json-only-for-json-columns-not-any-brace-wrapped-string\n\nAMS-187: Decode JSON only for JSON columns",
          "timestamp": "2026-10-22T13:58:52+03:00",
          "tree_id": "eb1678607dbc3b8e369fdc5851d8002faf946ef7",
          "url": "https://github.com/amsdal/amsdal-glue/commit/6021189da640da9bf37b3a83eae5f8a8d4cb5b4e"
        },
        "date": 1792666879809,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 36929.35923265958,
            "unit": "iter/sec",
            "range": "stddev: 0.0006944498214163554",
            "extra": "mean: 27.078725999546187 usec\nrounds: 4889"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9958.66885560234,
            "unit": "iter/sec",
            "range": "stddev: 0.000025088484328634003",
            "extra": "mean: 100.4150267972251 usec\nrounds: 3635"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 933.3382305923518,
            "unit": "iter/sec",
            "range": "stddev: 0.003058410039371349",
            "extra": "mean: 1.0714229496046044 msec\nrounds: 609"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 96.09393781277157,
            "unit": "iter/sec",
            "range": "stddev: 0.001791988732423161",
            "extra": "mean: 10.406483725834917 msec\nrounds: 93"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11048.787594934642,
            "unit": "iter/sec",
            "range": "stddev: 0.0015999337975746001",
            "extra": "mean: 90.50766805024415 usec\nrounds: 3348"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 31903.047924227085,
            "unit": "iter/sec",
            "range": "stddev: 0.000012316518077013602",
            "extra": "mean: 31.344967489473095 usec\nrounds: 4054"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 32205.89000878866,
            "unit": "iter/sec",
            "range": "stddev: 0.0010593113083657757",
            "extra": "mean: 31.05022092937379 usec\nrounds: 6166"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 31460.00141976567,
            "unit": "iter/sec",
            "range": "stddev: 0.0008040349803097906",
            "extra": "mean: 31.78639398826348 usec\nrounds: 9100"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23005.35758535484,
            "unit": "iter/sec",
            "range": "stddev: 0.0009663765737365226",
            "extra": "mean: 43.46813546756595 usec\nrounds: 8118"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34960.09391218549,
            "unit": "iter/sec",
            "range": "stddev: 0.0007802332312577889",
            "extra": "mean: 28.604042154802272 usec\nrounds: 12834"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 27750.843089891878,
            "unit": "iter/sec",
            "range": "stddev: 0.000884421110566372",
            "extra": "mean: 36.03494123622664 usec\nrounds: 9001"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 22510.519158177598,
            "unit": "iter/sec",
            "range": "stddev: 0.0007577756218592698",
            "extra": "mean: 44.4236755702154 usec\nrounds: 8642"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23963.606739431674,
            "unit": "iter/sec",
            "range": "stddev: 0.0008143202999634965",
            "extra": "mean: 41.72994536563306 usec\nrounds: 7386"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 29013.598082761633,
            "unit": "iter/sec",
            "range": "stddev: 0.0008611832553277086",
            "extra": "mean: 34.46659725372524 usec\nrounds: 10925"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 29155.07322736854,
            "unit": "iter/sec",
            "range": "stddev: 0.000009908298129390165",
            "extra": "mean: 34.2993479111305 usec\nrounds: 4339"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15048.023725688152,
            "unit": "iter/sec",
            "range": "stddev: 0.0012987330053519067",
            "extra": "mean: 66.45390904673562 usec\nrounds: 4035"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 35449.71383756899,
            "unit": "iter/sec",
            "range": "stddev: 0.0010547393583635947",
            "extra": "mean: 28.20897242166783 usec\nrounds: 8697"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 44833.18395505569,
            "unit": "iter/sec",
            "range": "stddev: 0.0009128057532344355",
            "extra": "mean: 22.304907030526284 usec\nrounds: 8383"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 73418.15568269677,
            "unit": "iter/sec",
            "range": "stddev: 0.000008450607164520884",
            "extra": "mean: 13.620609108213822 usec\nrounds: 1981"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 31120.494702248292,
            "unit": "iter/sec",
            "range": "stddev: 0.0013112442647248612",
            "extra": "mean: 32.133165284411604 usec\nrounds: 4293"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 16774.317155948105,
            "unit": "iter/sec",
            "range": "stddev: 0.0014261506469684406",
            "extra": "mean: 59.61494531808134 usec\nrounds: 6154"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 37634.614632875855,
            "unit": "iter/sec",
            "range": "stddev: 0.0011856132995488268",
            "extra": "mean: 26.571283106123435 usec\nrounds: 7407"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 35560.987502496566,
            "unit": "iter/sec",
            "range": "stddev: 0.0010664735447836024",
            "extra": "mean: 28.12070390142554 usec\nrounds: 8896"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 61898.597003184615,
            "unit": "iter/sec",
            "range": "stddev: 0.000011740549537012578",
            "extra": "mean: 16.15545502507191 usec\nrounds: 7312"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34032.55419102156,
            "unit": "iter/sec",
            "range": "stddev: 0.0011666622480581844",
            "extra": "mean: 29.38363057874214 usec\nrounds: 8751"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "20cea8464ece22dd6f85e91ba68b78b63fc6ed7c",
          "message": "Merge pull request #132 from amsdal/release/connections-0.2.4\n\nBump connections version",
          "timestamp": "2026-10-22T14:18:19+03:00",
          "tree_id": "7aeaa8d6aceae660886870569386ad3067d57cfd",
          "url": "https://github.com/amsdal/amsdal-glue/commit/20cea8464ece22dd6f85e91ba68b78b63fc6ed7c"
        },
        "date": 1792668028973,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 36719.235748234685,
            "unit": "iter/sec",
            "range": "stddev: 0.0006631743563293106",
            "extra": "mean: 27.233682281856208 usec\nrounds: 4404"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9942.587346443723,
            "unit": "iter/sec",
            "range": "stddev: 0.00002966712749533479",
            "extra": "mean: 100.577441782061 usec\nrounds: 4247"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 926.525122507552,
            "unit": "iter/sec",
            "range": "stddev: 0.0034907232773524165",
            "extra": "mean: 1.0793015490973359 msec\nrounds: 458"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 94.54514481326527,
            "unit": "iter/sec",
            "range": "stddev: 0.0018592726848468176",
            "extra": "mean: 10.576957727179808 msec\nrounds: 102"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13223.822673421151,
            "unit": "iter/sec",
            "range": "stddev: 0.001234464560458395",
            "extra": "mean: 75.62109873190616 usec\nrounds: 5605"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17696.475690284373,
            "unit": "iter/sec",
            "range": "stddev: 0.0013899468709655095",
            "extra": "mean: 56.50842673431382 usec\nrounds: 6236"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 32841.732113674145,
            "unit": "iter/sec",
            "range": "stddev: 0.0010341490409759074",
            "extra": "mean: 30.449063908649176 usec\nrounds: 6511"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 37728.907700636504,
            "unit": "iter/sec",
            "range": "stddev: 0.0006750583099684917",
            "extra": "mean: 26.5048754640498 usec\nrounds: 8690"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22723.599373600704,
            "unit": "iter/sec",
            "range": "stddev: 0.0008283438736978835",
            "extra": "mean: 44.007112762327466 usec\nrounds: 5304"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37621.49681614192,
            "unit": "iter/sec",
            "range": "stddev: 0.0006538777150650417",
            "extra": "mean: 26.58054794808002 usec\nrounds: 14445"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23487.186060181404,
            "unit": "iter/sec",
            "range": "stddev: 0.0011039399014607658",
            "extra": "mean: 42.576407298758234 usec\nrounds: 4911"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 23236.64326518589,
            "unit": "iter/sec",
            "range": "stddev: 0.0006227081992675397",
            "extra": "mean: 43.03547584681656 usec\nrounds: 8482"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 19160.845177897212,
            "unit": "iter/sec",
            "range": "stddev: 0.0009342591245221809",
            "extra": "mean: 52.189764632801236 usec\nrounds: 8893"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33635.0346014514,
            "unit": "iter/sec",
            "range": "stddev: 0.0006945349814912209",
            "extra": "mean: 29.730904452729437 usec\nrounds: 11601"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19132.39925523848,
            "unit": "iter/sec",
            "range": "stddev: 0.0011301791377166873",
            "extra": "mean: 52.26736002418507 usec\nrounds: 7479"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 22273.427036033416,
            "unit": "iter/sec",
            "range": "stddev: 0.000014496208284389698",
            "extra": "mean: 44.89654862640688 usec\nrounds: 1490"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 49761.293338491414,
            "unit": "iter/sec",
            "range": "stddev: 0.0007658469463047579",
            "extra": "mean: 20.095940698279215 usec\nrounds: 9231"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 39798.83829286891,
            "unit": "iter/sec",
            "range": "stddev: 0.0008695945677974631",
            "extra": "mean: 25.1263615445574 usec\nrounds: 8989"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 44500.567040187154,
            "unit": "iter/sec",
            "range": "stddev: 0.0008418468774720526",
            "extra": "mean: 22.4716237682304 usec\nrounds: 8617"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48516.81131965681,
            "unit": "iter/sec",
            "range": "stddev: 0.0008227907510143594",
            "extra": "mean: 20.611412267212323 usec\nrounds: 8697"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18248.369589559847,
            "unit": "iter/sec",
            "range": "stddev: 0.0012742907569419331",
            "extra": "mean: 54.79941619398778 usec\nrounds: 6869"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 29400.604761351788,
            "unit": "iter/sec",
            "range": "stddev: 0.0013274366845962952",
            "extra": "mean: 34.01290579282702 usec\nrounds: 7685"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 45072.27757547431,
            "unit": "iter/sec",
            "range": "stddev: 0.0009434431761291765",
            "extra": "mean: 22.1865868287992 usec\nrounds: 8757"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 38206.977272559256,
            "unit": "iter/sec",
            "range": "stddev: 0.0008772565034392289",
            "extra": "mean: 26.173229901602628 usec\nrounds: 6392"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 48936.43232334507,
            "unit": "iter/sec",
            "range": "stddev: 0.0007874010524215448",
            "extra": "mean: 20.43467315705708 usec\nrounds: 9094"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "18279e44df01fde38fc6c1d3748621d6ace7e6f7",
          "message": "Merge pull request #133 from amsdal/feature/ams-268-lakehouse-reference-index\n\nAMS-268: Lakehouse reference index",
          "timestamp": "2026-11-11T16:08:56+02:00",
          "tree_id": "765500c1062c4326d8e5a4e86e1215ddb929dbda",
          "url": "https://github.com/amsdal/amsdal-glue/commit/18279e44df01fde38fc6c1d3748621d6ace7e6f7"
        },
        "date": 1794406189797,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 37440.26169047225,
            "unit": "iter/sec",
            "range": "stddev: 0.0006663698839899416",
            "extra": "mean: 26.70921502278064 usec\nrounds: 4458"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9668.376495818324,
            "unit": "iter/sec",
            "range": "stddev: 0.0000298599292134548",
            "extra": "mean: 103.42998128305312 usec\nrounds: 4289"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 976.6351977848668,
            "unit": "iter/sec",
            "range": "stddev: 0.0027616535251745043",
            "extra": "mean: 1.0239237765218043 msec\nrounds: 628"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 101.59281493382449,
            "unit": "iter/sec",
            "range": "stddev: 0.001804462848722096",
            "extra": "mean: 9.843215788945113 msec\nrounds: 101"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14846.400673217287,
            "unit": "iter/sec",
            "range": "stddev: 0.0010375583817107176",
            "extra": "mean: 67.35639310907099 usec\nrounds: 5914"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17454.250745545392,
            "unit": "iter/sec",
            "range": "stddev: 0.0012469935722081503",
            "extra": "mean: 57.29263401668595 usec\nrounds: 4341"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 37545.64397881296,
            "unit": "iter/sec",
            "range": "stddev: 0.00080228407714203",
            "extra": "mean: 26.634248185070444 usec\nrounds: 6825"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 39513.19661560258,
            "unit": "iter/sec",
            "range": "stddev: 0.0006269849285167713",
            "extra": "mean: 25.308000507484373 usec\nrounds: 11476"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24094.88736128425,
            "unit": "iter/sec",
            "range": "stddev: 0.0008572975155034018",
            "extra": "mean: 41.502580402463444 usec\nrounds: 7999"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37115.697288427305,
            "unit": "iter/sec",
            "range": "stddev: 0.000672178774712877",
            "extra": "mean: 26.9427782059156 usec\nrounds: 12999"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24551.237575352196,
            "unit": "iter/sec",
            "range": "stddev: 0.0010203894862876432",
            "extra": "mean: 40.73114428267898 usec\nrounds: 5254"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 24531.95514729113,
            "unit": "iter/sec",
            "range": "stddev: 0.0005645950716251423",
            "extra": "mean: 40.76315947897133 usec\nrounds: 9239"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23477.75290927159,
            "unit": "iter/sec",
            "range": "stddev: 0.0007707600798349015",
            "extra": "mean: 42.59351411800107 usec\nrounds: 9462"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 37179.39201450469,
            "unit": "iter/sec",
            "range": "stddev: 0.0005437061211513703",
            "extra": "mean: 26.896620568993516 usec\nrounds: 13924"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21305.61459048605,
            "unit": "iter/sec",
            "range": "stddev: 0.0009067197202143955",
            "extra": "mean: 46.93598467920032 usec\nrounds: 8228"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 16389.292807035654,
            "unit": "iter/sec",
            "range": "stddev: 0.0010824571172625365",
            "extra": "mean: 61.01544537484353 usec\nrounds: 3662"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 86415.13436258049,
            "unit": "iter/sec",
            "range": "stddev: 0.000007532917291498993",
            "extra": "mean: 11.572047042178998 usec\nrounds: 2571"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 53942.267484518765,
            "unit": "iter/sec",
            "range": "stddev: 0.0006532697290576327",
            "extra": "mean: 18.538338238877266 usec\nrounds: 9848"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 34158.38724699987,
            "unit": "iter/sec",
            "range": "stddev: 0.001017427606108308",
            "extra": "mean: 29.27538682575917 usec\nrounds: 7836"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 54487.70315935845,
            "unit": "iter/sec",
            "range": "stddev: 0.0006437487795668915",
            "extra": "mean: 18.352764789430232 usec\nrounds: 9242"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 19592.220025402024,
            "unit": "iter/sec",
            "range": "stddev: 0.0010477499678308731",
            "extra": "mean: 51.040668117419244 usec\nrounds: 6055"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 45758.513653074115,
            "unit": "iter/sec",
            "range": "stddev: 0.000854178667077316",
            "extra": "mean: 21.853856696082147 usec\nrounds: 8046"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 42413.324269394965,
            "unit": "iter/sec",
            "range": "stddev: 0.0008054580366940708",
            "extra": "mean: 23.577496393547015 usec\nrounds: 9390"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 67453.32266501337,
            "unit": "iter/sec",
            "range": "stddev: 0.00000808487883359991",
            "extra": "mean: 14.825066586655769 usec\nrounds: 5149"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 52215.527874102045,
            "unit": "iter/sec",
            "range": "stddev: 0.0007132832216147713",
            "extra": "mean: 19.151391180246634 usec\nrounds: 9272"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b7e8f5da08bf4d49662e4a3efc7e730052db6899",
          "message": "Merge pull request #134 from amsdal/release/core-0.2.5-connections-0.2.5\n\nBump versions: core 0.2.5, connections 0.2.5",
          "timestamp": "2026-11-11T16:58:19+02:00",
          "tree_id": "69c8e5d2d8698465a4000bcd53486460ed742373",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b7e8f5da08bf4d49662e4a3efc7e730052db6899"
        },
        "date": 1794409222853,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 35544.78581817858,
            "unit": "iter/sec",
            "range": "stddev: 0.0007216855834620131",
            "extra": "mean: 28.13352161172885 usec\nrounds: 3919"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 10014.15707645279,
            "unit": "iter/sec",
            "range": "stddev: 0.000025875669795375222",
            "extra": "mean: 99.8586293749468 usec\nrounds: 4136"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1028.4789121098083,
            "unit": "iter/sec",
            "range": "stddev: 0.00031239313898967866",
            "extra": "mean: 972.3096781329361 usec\nrounds: 587"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 115.18762237497451,
            "unit": "iter/sec",
            "range": "stddev: 0.0015668996247106843",
            "extra": "mean: 8.681488335132599 msec\nrounds: 100"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13060.671605025567,
            "unit": "iter/sec",
            "range": "stddev: 0.0012665949189765771",
            "extra": "mean: 76.56574104621187 usec\nrounds: 5769"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17856.156609639864,
            "unit": "iter/sec",
            "range": "stddev: 0.0013493094706612475",
            "extra": "mean: 56.00309304299772 usec\nrounds: 5639"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31657.466636504818,
            "unit": "iter/sec",
            "range": "stddev: 0.001034826520797126",
            "extra": "mean: 31.588124579965008 usec\nrounds: 5107"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34934.06885946637,
            "unit": "iter/sec",
            "range": "stddev: 0.0007979820078730115",
            "extra": "mean: 28.62535148776469 usec\nrounds: 7220"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24136.65846218938,
            "unit": "iter/sec",
            "range": "stddev: 0.0008089521420724373",
            "extra": "mean: 41.430755693316975 usec\nrounds: 6974"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 43519.95889118656,
            "unit": "iter/sec",
            "range": "stddev: 0.0005747834031773262",
            "extra": "mean: 22.977962881360046 usec\nrounds: 14288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 24104.832439528396,
            "unit": "iter/sec",
            "range": "stddev: 0.0010292677007222944",
            "extra": "mean: 41.485457428865864 usec\nrounds: 9518"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 22525.97829106616,
            "unit": "iter/sec",
            "range": "stddev: 0.0008369291409714394",
            "extra": "mean: 44.39318848125685 usec\nrounds: 7923"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 24061.208681975513,
            "unit": "iter/sec",
            "range": "stddev: 0.0008512265315516334",
            "extra": "mean: 41.56067191874321 usec\nrounds: 7186"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32225.12779190563,
            "unit": "iter/sec",
            "range": "stddev: 0.0007405187147830879",
            "extra": "mean: 31.031684543115507 usec\nrounds: 9110"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 24016.710834169786,
            "unit": "iter/sec",
            "range": "stddev: 0.0007517746779321976",
            "extra": "mean: 41.63767498825233 usec\nrounds: 7640"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 12829.667086846728,
            "unit": "iter/sec",
            "range": "stddev: 0.0013876313973375577",
            "extra": "mean: 77.94434518298789 usec\nrounds: 3831"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 50491.73329148811,
            "unit": "iter/sec",
            "range": "stddev: 0.0007715486361840803",
            "extra": "mean: 19.805222257414165 usec\nrounds: 8899"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 51844.67539161625,
            "unit": "iter/sec",
            "range": "stddev: 0.0007393687034702518",
            "extra": "mean: 19.288383859024204 usec\nrounds: 9940"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 47724.5466355273,
            "unit": "iter/sec",
            "range": "stddev: 0.0007602228844106427",
            "extra": "mean: 20.95357778119941 usec\nrounds: 9069"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 39111.623173372216,
            "unit": "iter/sec",
            "range": "stddev: 0.0009643994239200014",
            "extra": "mean: 25.567847071118617 usec\nrounds: 4806"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17633.507784018122,
            "unit": "iter/sec",
            "range": "stddev: 0.001294653038262996",
            "extra": "mean: 56.71021399986767 usec\nrounds: 5629"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 33004.39047519334,
            "unit": "iter/sec",
            "range": "stddev: 0.0011272183462011842",
            "extra": "mean: 30.298999181688174 usec\nrounds: 7821"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 51348.66143719439,
            "unit": "iter/sec",
            "range": "stddev: 0.0007149311746540279",
            "extra": "mean: 19.474704344983184 usec\nrounds: 8499"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 41155.27134512941,
            "unit": "iter/sec",
            "range": "stddev: 0.0008274496687491243",
            "extra": "mean: 24.298223953232338 usec\nrounds: 7769"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 85381.8080979319,
            "unit": "iter/sec",
            "range": "stddev: 0.000008300565813471038",
            "extra": "mean: 11.712096783579613 usec\nrounds: 4900"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4b93e5f7c3973d9a4351ff4c32775f8d2df26193",
          "message": "Merge pull request #135 from amsdal/feature/macos-15-release-runner\n\nBuild macOS wheels on macos-15: macos-14 runners were retired on 2026…",
          "timestamp": "2026-11-11T17:55:38+02:00",
          "tree_id": "cdb7f2df660a63d2fc841fc6588681fa73ee4c0a",
          "url": "https://github.com/amsdal/amsdal-glue/commit/4b93e5f7c3973d9a4351ff4c32775f8d2df26193"
        },
        "date": 1794412589041,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 39826.42678155347,
            "unit": "iter/sec",
            "range": "stddev: 0.000577161859784815",
            "extra": "mean: 25.108956057869925 usec\nrounds: 4893"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 10078.239475282408,
            "unit": "iter/sec",
            "range": "stddev: 0.000024854718495419576",
            "extra": "mean: 99.22367914084305 usec\nrounds: 3979"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 954.255332277255,
            "unit": "iter/sec",
            "range": "stddev: 0.0026286088553765293",
            "extra": "mean: 1.0479375552595331 msec\nrounds: 623"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 94.18500215381891,
            "unit": "iter/sec",
            "range": "stddev: 0.002118882379836795",
            "extra": "mean: 10.61740167895142 msec\nrounds: 98"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13261.092772576985,
            "unit": "iter/sec",
            "range": "stddev: 0.0012060557217512301",
            "extra": "mean: 75.40856678628553 usec\nrounds: 4144"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 21326.656652406426,
            "unit": "iter/sec",
            "range": "stddev: 0.0009885560047525135",
            "extra": "mean: 46.88967503432675 usec\nrounds: 7041"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 58775.7174124483,
            "unit": "iter/sec",
            "range": "stddev: 0.000008941004701969172",
            "extra": "mean: 17.013828907994014 usec\nrounds: 4316"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35950.11082601061,
            "unit": "iter/sec",
            "range": "stddev: 0.0008809318754161396",
            "extra": "mean: 27.81632593122579 usec\nrounds: 10325"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21873.595102015122,
            "unit": "iter/sec",
            "range": "stddev: 0.0008477819005810958",
            "extra": "mean: 45.71722185293053 usec\nrounds: 7332"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 40891.3009677453,
            "unit": "iter/sec",
            "range": "stddev: 0.0005636750525603386",
            "extra": "mean: 24.455079108116202 usec\nrounds: 15710"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 30418.961334455813,
            "unit": "iter/sec",
            "range": "stddev: 0.0007265349177597303",
            "extra": "mean: 32.87423225944574 usec\nrounds: 11189"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 24407.24471583981,
            "unit": "iter/sec",
            "range": "stddev: 0.0006400765539220961",
            "extra": "mean: 40.97144153887309 usec\nrounds: 10139"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23330.267582533907,
            "unit": "iter/sec",
            "range": "stddev: 0.000803332415595471",
            "extra": "mean: 42.8627745679456 usec\nrounds: 9089"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 35820.330137164136,
            "unit": "iter/sec",
            "range": "stddev: 0.0006023673911842392",
            "extra": "mean: 27.91710730109896 usec\nrounds: 11200"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 25029.32133996736,
            "unit": "iter/sec",
            "range": "stddev: 0.0006723354568644752",
            "extra": "mean: 39.95314081501597 usec\nrounds: 9562"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14810.047464070394,
            "unit": "iter/sec",
            "range": "stddev: 0.001247537561090071",
            "extra": "mean: 67.52172823389184 usec\nrounds: 2532"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 60256.1608731592,
            "unit": "iter/sec",
            "range": "stddev: 0.0005070019527894753",
            "extra": "mean: 16.59581336595649 usec\nrounds: 10003"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 43677.67445317676,
            "unit": "iter/sec",
            "range": "stddev: 0.0007292175556502056",
            "extra": "mean: 22.894991835520404 usec\nrounds: 8131"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 51004.28059832482,
            "unit": "iter/sec",
            "range": "stddev: 0.0006518511542302169",
            "extra": "mean: 19.606197524386687 usec\nrounds: 9810"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 49768.94198606008,
            "unit": "iter/sec",
            "range": "stddev: 0.0007456668136379271",
            "extra": "mean: 20.092852290894445 usec\nrounds: 7890"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17661.281655532595,
            "unit": "iter/sec",
            "range": "stddev: 0.001199562828214371",
            "extra": "mean: 56.62103235224374 usec\nrounds: 6833"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 81202.06875890626,
            "unit": "iter/sec",
            "range": "stddev: 0.000007891929716507722",
            "extra": "mean: 12.314957183776428 usec\nrounds: 6703"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 42355.45838990312,
            "unit": "iter/sec",
            "range": "stddev: 0.0010946023637654226",
            "extra": "mean: 23.60970788686788 usec\nrounds: 8377"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 43963.41904541852,
            "unit": "iter/sec",
            "range": "stddev: 0.0006719733293239303",
            "extra": "mean: 22.746183570638625 usec\nrounds: 7281"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 45704.04137745926,
            "unit": "iter/sec",
            "range": "stddev: 0.0006984953741742366",
            "extra": "mean: 21.879903174015354 usec\nrounds: 9307"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0d24d74613f47c7c26648f4801ef1f8ca73e3d6c",
          "message": "Merge pull request #136 from amsdal/feature/ams-337-store-scalar-values-of-any-typed-fields-as-json-on-postgresql\n\nAMS-337: Store scalar values of any typed fields as json",
          "timestamp": "2026-11-22T10:47:14+02:00",
          "tree_id": "fc0b561e176ed334771e300416684cf2e530cb47",
          "url": "https://github.com/amsdal/amsdal-glue/commit/0d24d74613f47c7c26648f4801ef1f8ca73e3d6c"
        },
        "date": 1795337384762,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 54925.7252372823,
            "unit": "iter/sec",
            "range": "stddev: 0.000011018892585973944",
            "extra": "mean: 18.206405025695016 usec\nrounds: 233"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8354.1404404206,
            "unit": "iter/sec",
            "range": "stddev: 0.0007794782919121451",
            "extra": "mean: 119.70112390756668 usec\nrounds: 3879"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1003.7717087442246,
            "unit": "iter/sec",
            "range": "stddev: 0.00036235794065311925",
            "extra": "mean: 996.2424635887146 usec\nrounds: 620"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 81.67202825151924,
            "unit": "iter/sec",
            "range": "stddev: 0.01159468578418109",
            "extra": "mean: 12.244094109189684 msec\nrounds: 69"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 14910.873334706603,
            "unit": "iter/sec",
            "range": "stddev: 0.0010715956932171758",
            "extra": "mean: 67.06515289566549 usec\nrounds: 3772"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 19338.18945800978,
            "unit": "iter/sec",
            "range": "stddev: 0.0011285433767773247",
            "extra": "mean: 51.71114918340016 usec\nrounds: 6496"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 32628.630841515947,
            "unit": "iter/sec",
            "range": "stddev: 0.0010110319790235468",
            "extra": "mean: 30.647930183071676 usec\nrounds: 5852"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34139.607282556855,
            "unit": "iter/sec",
            "range": "stddev: 0.0008441053774172036",
            "extra": "mean: 29.29149101580134 usec\nrounds: 7433"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23156.962930743004,
            "unit": "iter/sec",
            "range": "stddev: 0.0008193712299301418",
            "extra": "mean: 43.18355576207309 usec\nrounds: 7945"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 40148.63713710844,
            "unit": "iter/sec",
            "range": "stddev: 0.0006492452556327544",
            "extra": "mean: 24.907445714408166 usec\nrounds: 11601"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 23506.260635940187,
            "unit": "iter/sec",
            "range": "stddev: 0.001087116164468588",
            "extra": "mean: 42.54185791129355 usec\nrounds: 5199"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 19843.126492593212,
            "unit": "iter/sec",
            "range": "stddev: 0.0008963209840297017",
            "extra": "mean: 50.39528424985181 usec\nrounds: 4441"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 24696.017484972275,
            "unit": "iter/sec",
            "range": "stddev: 0.000689373627029378",
            "extra": "mean: 40.492358762238 usec\nrounds: 9046"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 33051.32726949334,
            "unit": "iter/sec",
            "range": "stddev: 0.0007007575047888478",
            "extra": "mean: 30.255971018840402 usec\nrounds: 10738"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19697.137676085873,
            "unit": "iter/sec",
            "range": "stddev: 0.0010437511089542112",
            "extra": "mean: 50.76879780426633 usec\nrounds: 7786"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15256.948301012217,
            "unit": "iter/sec",
            "range": "stddev: 0.0011933307964498156",
            "extra": "mean: 65.54390696425546 usec\nrounds: 3928"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 45825.301393366695,
            "unit": "iter/sec",
            "range": "stddev: 0.0008669740939026048",
            "extra": "mean: 21.822005957275646 usec\nrounds: 8335"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 47597.19268846201,
            "unit": "iter/sec",
            "range": "stddev: 0.0008273076744705094",
            "extra": "mean: 21.00964244982476 usec\nrounds: 9077"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 41186.90362638601,
            "unit": "iter/sec",
            "range": "stddev: 0.0009482836201373843",
            "extra": "mean: 24.279562481102833 usec\nrounds: 8308"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 49257.92038587822,
            "unit": "iter/sec",
            "range": "stddev: 0.0007686174382283119",
            "extra": "mean: 20.30130367190026 usec\nrounds: 8784"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 17773.347674221066,
            "unit": "iter/sec",
            "range": "stddev: 0.0012202933838854557",
            "extra": "mean: 56.26402061837942 usec\nrounds: 5790"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 29365.07420103215,
            "unit": "iter/sec",
            "range": "stddev: 0.0013188202019358342",
            "extra": "mean: 34.05406004269014 usec\nrounds: 7738"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 47674.91947651595,
            "unit": "iter/sec",
            "range": "stddev: 0.0008408079817090783",
            "extra": "mean: 20.975389386710702 usec\nrounds: 9041"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 36023.8009990629,
            "unit": "iter/sec",
            "range": "stddev: 0.001004697715196685",
            "extra": "mean: 27.759424943137272 usec\nrounds: 6910"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 43027.31800386233,
            "unit": "iter/sec",
            "range": "stddev: 0.0009535457314782241",
            "extra": "mean: 23.24104885901174 usec\nrounds: 7750"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f9224e686c1bf0d4e567c5098d479cd234cb98fd",
          "message": "Merge pull request #137 from amsdal/release/connections-0.2.6\n\nBump versions: connections 0.2.6",
          "timestamp": "2026-11-22T11:15:43+02:00",
          "tree_id": "29bde56ee513477f8f148a4450d5335029518646",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f9224e686c1bf0d4e567c5098d479cd234cb98fd"
        },
        "date": 1795339070977,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 34410.68671448757,
            "unit": "iter/sec",
            "range": "stddev: 0.0007822719990090332",
            "extra": "mean: 29.06073942369132 usec\nrounds: 4854"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8033.728025490858,
            "unit": "iter/sec",
            "range": "stddev: 0.0009893952979662588",
            "extra": "mean: 124.47521210912544 usec\nrounds: 3589"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1053.6221940051917,
            "unit": "iter/sec",
            "range": "stddev: 0.00017559322129919561",
            "extra": "mean: 949.106810476956 usec\nrounds: 596"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 84.40955030246477,
            "unit": "iter/sec",
            "range": "stddev: 0.0021806993294116437",
            "extra": "mean: 11.847000681992734 msec\nrounds: 66"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 10759.814477964383,
            "unit": "iter/sec",
            "range": "stddev: 0.001798226484629918",
            "extra": "mean: 92.93840540168746 usec\nrounds: 5331"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 30091.933674015327,
            "unit": "iter/sec",
            "range": "stddev: 0.000012691627546306325",
            "extra": "mean: 33.23149687995988 usec\nrounds: 3453"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 26714.033170875486,
            "unit": "iter/sec",
            "range": "stddev: 0.0013986562454968783",
            "extra": "mean: 37.43350895776504 usec\nrounds: 5197"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 35829.203763387464,
            "unit": "iter/sec",
            "range": "stddev: 0.0006603883258549896",
            "extra": "mean: 27.91019322125888 usec\nrounds: 9316"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21803.52433776651,
            "unit": "iter/sec",
            "range": "stddev: 0.0009383149857314496",
            "extra": "mean: 45.86414492027196 usec\nrounds: 6823"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 32702.047447047284,
            "unit": "iter/sec",
            "range": "stddev: 0.000840422210646067",
            "extra": "mean: 30.57912510277064 usec\nrounds: 11991"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 27139.268099730718,
            "unit": "iter/sec",
            "range": "stddev: 0.0008324416350185464",
            "extra": "mean: 36.84697746178065 usec\nrounds: 8495"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18960.55039644689,
            "unit": "iter/sec",
            "range": "stddev: 0.0010162964476225027",
            "extra": "mean: 52.74108499442056 usec\nrounds: 8737"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23711.869802956113,
            "unit": "iter/sec",
            "range": "stddev: 0.0008310867787640284",
            "extra": "mean: 42.17297110307733 usec\nrounds: 8780"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 31513.359935732147,
            "unit": "iter/sec",
            "range": "stddev: 0.0008265156674098044",
            "extra": "mean: 31.732573170216835 usec\nrounds: 11506"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 18000.323779330756,
            "unit": "iter/sec",
            "range": "stddev: 0.0012931953047438417",
            "extra": "mean: 55.554556254608634 usec\nrounds: 3987"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 21239.1556989831,
            "unit": "iter/sec",
            "range": "stddev: 0.000015771803664951183",
            "extra": "mean: 47.082850852111726 usec\nrounds: 1973"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 38140.89563758001,
            "unit": "iter/sec",
            "range": "stddev: 0.0009143915172059232",
            "extra": "mean: 26.21857676081171 usec\nrounds: 8653"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 46659.0098106485,
            "unit": "iter/sec",
            "range": "stddev: 0.0008351954605064761",
            "extra": "mean: 21.432087908813283 usec\nrounds: 8761"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 40083.57091452442,
            "unit": "iter/sec",
            "range": "stddev: 0.0009252784768105377",
            "extra": "mean: 24.94787707742991 usec\nrounds: 6965"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 48576.314387266604,
            "unit": "iter/sec",
            "range": "stddev: 0.0007823654645870188",
            "extra": "mean: 20.586164525115386 usec\nrounds: 8891"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18150.925478603778,
            "unit": "iter/sec",
            "range": "stddev: 0.0012294889179973556",
            "extra": "mean: 55.09360947896541 usec\nrounds: 6715"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 30657.43460958376,
            "unit": "iter/sec",
            "range": "stddev: 0.0012746234687644837",
            "extra": "mean: 32.61851530419287 usec\nrounds: 8007"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 48213.277754336275,
            "unit": "iter/sec",
            "range": "stddev: 0.0008112986386962993",
            "extra": "mean: 20.741174352329956 usec\nrounds: 9334"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 37633.011225864786,
            "unit": "iter/sec",
            "range": "stddev: 0.0008774387001505945",
            "extra": "mean: 26.57241521275635 usec\nrounds: 7637"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 41574.32890533203,
            "unit": "iter/sec",
            "range": "stddev: 0.000911328663507298",
            "extra": "mean: 24.053304679363016 usec\nrounds: 7365"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b481d0761eef7c4ac9901a1ec0263484371a9682",
          "message": "Merge pull request #138 from amsdal/feature/ams-364-amsdal-models-saving-an-instance-of-a-migration-built-class-raises-typeerror-regression-from-ams-337\n\nAMS-364: Keep numeric-looking strings in Any fields as strings on SQLite",
          "timestamp": "2026-11-23T23:09:35+02:00",
          "tree_id": "f191d10ad1b9efbea7986ecf960d2c6796f3a71b",
          "url": "https://github.com/amsdal/amsdal-glue/commit/b481d0761eef7c4ac9901a1ec0263484371a9682"
        },
        "date": 1795468229927,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 36442.16937132305,
            "unit": "iter/sec",
            "range": "stddev: 0.000707685861888394",
            "extra": "mean: 27.44073739986832 usec\nrounds: 4906"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8433.152144642796,
            "unit": "iter/sec",
            "range": "stddev: 0.0010788748958175027",
            "extra": "mean: 118.57962276125367 usec\nrounds: 3696"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1056.2226397436455,
            "unit": "iter/sec",
            "range": "stddev: 0.00019888220175008118",
            "extra": "mean: 946.7700865062966 usec\nrounds: 591"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 88.81295986775433,
            "unit": "iter/sec",
            "range": "stddev: 0.0021109188239679952",
            "extra": "mean: 11.259617982432246 msec\nrounds: 64"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12606.381628238945,
            "unit": "iter/sec",
            "range": "stddev: 0.0015333344052092645",
            "extra": "mean: 79.32490301260977 usec\nrounds: 5184"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17099.078459677123,
            "unit": "iter/sec",
            "range": "stddev: 0.0014008789428024318",
            "extra": "mean: 58.482683868501454 usec\nrounds: 5727"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 24232.295108363807,
            "unit": "iter/sec",
            "range": "stddev: 0.0014622455112360123",
            "extra": "mean: 41.267242559077644 usec\nrounds: 3854"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 37535.38813217542,
            "unit": "iter/sec",
            "range": "stddev: 0.0006552140243898677",
            "extra": "mean: 26.64152549798193 usec\nrounds: 9652"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23574.11911519987,
            "unit": "iter/sec",
            "range": "stddev: 0.0008439831060709538",
            "extra": "mean: 42.419400492264025 usec\nrounds: 8139"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 34210.478039480644,
            "unit": "iter/sec",
            "range": "stddev: 0.0008515598384738839",
            "extra": "mean: 29.23081047993392 usec\nrounds: 13329"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 27819.90993282298,
            "unit": "iter/sec",
            "range": "stddev: 0.0008745148283057907",
            "extra": "mean: 35.94547942156212 usec\nrounds: 9451"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 22360.11946627339,
            "unit": "iter/sec",
            "range": "stddev: 0.0007908516265646663",
            "extra": "mean: 44.72248019552568 usec\nrounds: 8343"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 24268.24683517832,
            "unit": "iter/sec",
            "range": "stddev: 0.0008046880152427175",
            "extra": "mean: 41.20610799748576 usec\nrounds: 8404"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 28979.960999945604,
            "unit": "iter/sec",
            "range": "stddev: 0.0008671987170433516",
            "extra": "mean: 34.50660268320848 usec\nrounds: 11249"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21854.96222357125,
            "unit": "iter/sec",
            "range": "stddev: 0.001017791891053092",
            "extra": "mean: 45.75619897075225 usec\nrounds: 7732"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15000.497978557984,
            "unit": "iter/sec",
            "range": "stddev: 0.0012585143842389298",
            "extra": "mean: 66.66445350210509 usec\nrounds: 3496"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 37427.69129928459,
            "unit": "iter/sec",
            "range": "stddev: 0.0009927488248055395",
            "extra": "mean: 26.718185527492434 usec\nrounds: 9380"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 44294.26809128093,
            "unit": "iter/sec",
            "range": "stddev: 0.0009515644103391668",
            "extra": "mean: 22.576284541810598 usec\nrounds: 8589"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 41383.0717308985,
            "unit": "iter/sec",
            "range": "stddev: 0.000926178325132618",
            "extra": "mean: 24.16447011238545 usec\nrounds: 8309"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 44216.723442944334,
            "unit": "iter/sec",
            "range": "stddev: 0.0009648463746525588",
            "extra": "mean: 22.615877481070346 usec\nrounds: 8539"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 16866.41117666189,
            "unit": "iter/sec",
            "range": "stddev: 0.0014055333681533967",
            "extra": "mean: 59.28943564376655 usec\nrounds: 6072"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 39205.764113173536,
            "unit": "iter/sec",
            "range": "stddev: 0.0011333417632347139",
            "extra": "mean: 25.50645351824656 usec\nrounds: 8048"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 47150.55040317932,
            "unit": "iter/sec",
            "range": "stddev: 0.0008471794719782714",
            "extra": "mean: 21.20866016301203 usec\nrounds: 8928"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35128.077180296284,
            "unit": "iter/sec",
            "range": "stddev: 0.00100961971991484",
            "extra": "mean: 28.46725697132409 usec\nrounds: 6292"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 36125.970588520555,
            "unit": "iter/sec",
            "range": "stddev: 0.001024879652059463",
            "extra": "mean: 27.680917182547933 usec\nrounds: 9047"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1ddd5dad9e265c9cab8a401057744e99479a4c52",
          "message": "Merge pull request #139 from amsdal/feature/ams-338-pilot-the-documentation-standard-on-amsdal-models-overview-guides-tested-examples-skill-in-the-wheel\n\nAMS-338: Delete todos",
          "timestamp": "2026-11-23T23:36:30+02:00",
          "tree_id": "e0b6d1d5f136f61108a7b6f1df4a4b00b0ed1971",
          "url": "https://github.com/amsdal/amsdal-glue/commit/1ddd5dad9e265c9cab8a401057744e99479a4c52"
        },
        "date": 1795469916791,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 33808.77983137003,
            "unit": "iter/sec",
            "range": "stddev: 0.0008036545122888102",
            "extra": "mean: 29.578115654801998 usec\nrounds: 4237"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9885.639709364368,
            "unit": "iter/sec",
            "range": "stddev: 0.0000250899600237452",
            "extra": "mean: 101.15683247617554 usec\nrounds: 3530"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 930.9089813678961,
            "unit": "iter/sec",
            "range": "stddev: 0.0031523261706122175",
            "extra": "mean: 1.07421887640463 msec\nrounds: 613"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 90.14043031632713,
            "unit": "iter/sec",
            "range": "stddev: 0.0018607362343394836",
            "extra": "mean: 11.09380104455603 msec\nrounds: 83"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13616.000229536889,
            "unit": "iter/sec",
            "range": "stddev: 0.0012641947320369397",
            "extra": "mean: 73.44300698752355 usec\nrounds: 5643"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17851.251822767015,
            "unit": "iter/sec",
            "range": "stddev: 0.00135038207015168",
            "extra": "mean: 56.0184803804418 usec\nrounds: 6055"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31919.99731356067,
            "unit": "iter/sec",
            "range": "stddev: 0.0010378159767261506",
            "extra": "mean: 31.328323438647875 usec\nrounds: 6051"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 36844.92847637648,
            "unit": "iter/sec",
            "range": "stddev: 0.0007016243866991749",
            "extra": "mean: 27.140777343106002 usec\nrounds: 9288"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 23621.95405520344,
            "unit": "iter/sec",
            "range": "stddev: 0.0008419791000295916",
            "extra": "mean: 42.333500338839244 usec\nrounds: 7700"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 35318.56674234456,
            "unit": "iter/sec",
            "range": "stddev: 0.0007818724572561522",
            "extra": "mean: 28.31371972977227 usec\nrounds: 13085"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 20991.999071019472,
            "unit": "iter/sec",
            "range": "stddev: 0.0012861081884749522",
            "extra": "mean: 47.637197230089015 usec\nrounds: 4310"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21599.4345153502,
            "unit": "iter/sec",
            "range": "stddev: 0.0007851047253132331",
            "extra": "mean: 46.29750835788427 usec\nrounds: 6789"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23913.22526854635,
            "unit": "iter/sec",
            "range": "stddev: 0.0008340472706972083",
            "extra": "mean: 41.81786391295885 usec\nrounds: 7600"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 27829.137892880215,
            "unit": "iter/sec",
            "range": "stddev: 0.0009226638410112652",
            "extra": "mean: 35.93356013575394 usec\nrounds: 10745"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22503.221688406666,
            "unit": "iter/sec",
            "range": "stddev: 0.0009200267651959603",
            "extra": "mean: 44.43808152657473 usec\nrounds: 8273"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14537.007109276989,
            "unit": "iter/sec",
            "range": "stddev: 0.0012902422034122244",
            "extra": "mean: 68.78995053678115 usec\nrounds: 3654"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 48463.12160715866,
            "unit": "iter/sec",
            "range": "stddev: 0.0008076485315708944",
            "extra": "mean: 20.634246553616276 usec\nrounds: 8821"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 44230.905693947934,
            "unit": "iter/sec",
            "range": "stddev: 0.0009505150197869841",
            "extra": "mean: 22.608625898809688 usec\nrounds: 8357"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 39829.83957607575,
            "unit": "iter/sec",
            "range": "stddev: 0.0009458410783554705",
            "extra": "mean: 25.106804612907894 usec\nrounds: 6738"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 42193.48530952388,
            "unit": "iter/sec",
            "range": "stddev: 0.0009299491142313527",
            "extra": "mean: 23.700341241406782 usec\nrounds: 6382"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 14848.68556918884,
            "unit": "iter/sec",
            "range": "stddev: 0.0015530671471558225",
            "extra": "mean: 67.3460283969518 usec\nrounds: 6274"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 79685.34275942281,
            "unit": "iter/sec",
            "range": "stddev: 0.00000784859440379455",
            "extra": "mean: 12.549359334741016 usec\nrounds: 8052"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 32001.87692117324,
            "unit": "iter/sec",
            "range": "stddev: 0.0013559047572315477",
            "extra": "mean: 31.248167176668787 usec\nrounds: 9172"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 62261.01618065116,
            "unit": "iter/sec",
            "range": "stddev: 0.000010220730204036257",
            "extra": "mean: 16.06141469163444 usec\nrounds: 6642"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 32583.1676381712,
            "unit": "iter/sec",
            "range": "stddev: 0.0012215533765547366",
            "extra": "mean: 30.690693154968127 usec\nrounds: 8443"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "127112856+oleksii-kuzmenko-litslink@users.noreply.github.com",
            "name": "Oleksii Kuzmenko",
            "username": "oleksii-kuzmenko-litslink"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30c386c2adf1d66e8b5c9ed7fa9eef515ceaa565",
          "message": "Merge pull request #140 from amsdal/release/connections-0.2.7\n\nBump versions: connections 0.2.7",
          "timestamp": "2026-11-23T23:56:51+02:00",
          "tree_id": "38e16d31503568df1093a008b4ae11d35db4273f",
          "url": "https://github.com/amsdal/amsdal-glue/commit/30c386c2adf1d66e8b5c9ed7fa9eef515ceaa565"
        },
        "date": 1795471064907,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 31011.87247190274,
            "unit": "iter/sec",
            "range": "stddev: 0.0008314952260444585",
            "extra": "mean: 32.245714956619146 usec\nrounds: 3558"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9928.62214590834,
            "unit": "iter/sec",
            "range": "stddev: 0.000025835235483689083",
            "extra": "mean: 100.71890996598228 usec\nrounds: 4034"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 946.6276392208379,
            "unit": "iter/sec",
            "range": "stddev: 0.0027724193992942248",
            "extra": "mean: 1.0563815787410271 msec\nrounds: 613"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 99.04351800266325,
            "unit": "iter/sec",
            "range": "stddev: 0.0018579055626499626",
            "extra": "mean: 10.096571892499924 msec\nrounds: 100"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13936.755698173853,
            "unit": "iter/sec",
            "range": "stddev: 0.0011434461882255883",
            "extra": "mean: 71.75271072097726 usec\nrounds: 5920"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 14064.891784140296,
            "unit": "iter/sec",
            "range": "stddev: 0.0016737112517521144",
            "extra": "mean: 71.09901841744772 usec\nrounds: 3502"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 55165.261742935436,
            "unit": "iter/sec",
            "range": "stddev: 0.000009015013742638244",
            "extra": "mean: 18.127349864846092 usec\nrounds: 5976"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 29860.041213717726,
            "unit": "iter/sec",
            "range": "stddev: 0.0009276093331575184",
            "extra": "mean: 33.48957199498436 usec\nrounds: 9590"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 30323.12444957844,
            "unit": "iter/sec",
            "range": "stddev: 0.000009451787505421476",
            "extra": "mean: 32.97813197524578 usec\nrounds: 4753"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 35608.71241606243,
            "unit": "iter/sec",
            "range": "stddev: 0.0007591452007550334",
            "extra": "mean: 28.083014862085225 usec\nrounds: 14221"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 21690.018699597458,
            "unit": "iter/sec",
            "range": "stddev: 0.001127845514896312",
            "extra": "mean: 46.10415573401783 usec\nrounds: 7652"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 20423.633096892776,
            "unit": "iter/sec",
            "range": "stddev: 0.0009689931474976915",
            "extra": "mean: 48.96288506828585 usec\nrounds: 7666"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23682.60122910353,
            "unit": "iter/sec",
            "range": "stddev: 0.0008564452377165172",
            "extra": "mean: 42.22509133714166 usec\nrounds: 8448"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32656.217490955696,
            "unit": "iter/sec",
            "range": "stddev: 0.0007219329273074658",
            "extra": "mean: 30.622040053382023 usec\nrounds: 9398"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 22373.096099025817,
            "unit": "iter/sec",
            "range": "stddev: 0.000857401688003981",
            "extra": "mean: 44.69654068323349 usec\nrounds: 7602"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15309.7393623136,
            "unit": "iter/sec",
            "range": "stddev: 0.001162322408395468",
            "extra": "mean: 65.31789838706179 usec\nrounds: 3715"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 47698.74961036411,
            "unit": "iter/sec",
            "range": "stddev: 0.0007577597221383866",
            "extra": "mean: 20.964910153173438 usec\nrounds: 8181"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 38494.493205751205,
            "unit": "iter/sec",
            "range": "stddev: 0.0008885284239709654",
            "extra": "mean: 25.977741664373873 usec\nrounds: 8826"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 41433.39187099854,
            "unit": "iter/sec",
            "range": "stddev: 0.0008805391176930156",
            "extra": "mean: 24.13512278003853 usec\nrounds: 7616"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 50101.542280271344,
            "unit": "iter/sec",
            "range": "stddev: 0.0007330039758952381",
            "extra": "mean: 19.95946540739073 usec\nrounds: 9185"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18352.839550720473,
            "unit": "iter/sec",
            "range": "stddev: 0.0011660063400786539",
            "extra": "mean: 54.48748120073567 usec\nrounds: 6454"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 39585.03026784793,
            "unit": "iter/sec",
            "range": "stddev: 0.0010118557517540666",
            "extra": "mean: 25.26207491149067 usec\nrounds: 7126"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 40289.63547881583,
            "unit": "iter/sec",
            "range": "stddev: 0.0008421193097643325",
            "extra": "mean: 24.82027916399981 usec\nrounds: 9447"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 39226.930649685244,
            "unit": "iter/sec",
            "range": "stddev: 0.0008876380931635264",
            "extra": "mean: 25.4926904409235 usec\nrounds: 7846"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 46975.11092288539,
            "unit": "iter/sec",
            "range": "stddev: 0.0007370986661636336",
            "extra": "mean: 21.287868838492066 usec\nrounds: 9074"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2760542c432d8176e2d1c1b5610aecd0aa32234a",
          "message": "Merge pull request #141 from amsdal/feature/ams-381-sqlite-regexp\n\nAMS-381: Register REGEXP on SQLite and document regex differences",
          "timestamp": "2026-11-26T18:20:08+02:00",
          "tree_id": "6c6f478f86da9454ab7c5a755b42b646eb992bb7",
          "url": "https://github.com/amsdal/amsdal-glue/commit/2760542c432d8176e2d1c1b5610aecd0aa32234a"
        },
        "date": 1795710064396,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 33194.508684407636,
            "unit": "iter/sec",
            "range": "stddev: 0.0008702498510584062",
            "extra": "mean: 30.125464711870467 usec\nrounds: 4795"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9125.493963593506,
            "unit": "iter/sec",
            "range": "stddev: 0.00003283559016546589",
            "extra": "mean: 109.5831090338273 usec\nrounds: 2452"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1000.8183562274576,
            "unit": "iter/sec",
            "range": "stddev: 0.0003127480369909242",
            "extra": "mean: 999.1823129318468 usec\nrounds: 597"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 106.14194926470435,
            "unit": "iter/sec",
            "range": "stddev: 0.001819227127807178",
            "extra": "mean: 9.421345725488127 msec\nrounds: 89"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 12304.25717278921,
            "unit": "iter/sec",
            "range": "stddev: 0.0014673129664375206",
            "extra": "mean: 81.27268358885524 usec\nrounds: 4980"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20632.68844942384,
            "unit": "iter/sec",
            "range": "stddev: 0.0012697278563927998",
            "extra": "mean: 48.46678136255794 usec\nrounds: 6260"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29787.533195916407,
            "unit": "iter/sec",
            "range": "stddev: 0.0012161542066650485",
            "extra": "mean: 33.57109141676393 usec\nrounds: 5913"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 26288.061774882583,
            "unit": "iter/sec",
            "range": "stddev: 0.001116208017192314",
            "extra": "mean: 38.04008102854766 usec\nrounds: 8496"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21941.42560543919,
            "unit": "iter/sec",
            "range": "stddev: 0.0010397038376376282",
            "extra": "mean: 45.575890007443455 usec\nrounds: 7640"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 37351.922899576275,
            "unit": "iter/sec",
            "range": "stddev: 0.0008115704759303305",
            "extra": "mean: 26.772383384078577 usec\nrounds: 11517"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 26172.913453504698,
            "unit": "iter/sec",
            "range": "stddev: 0.0009745593604713401",
            "extra": "mean: 38.207439220569256 usec\nrounds: 8454"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21310.99428723044,
            "unit": "iter/sec",
            "range": "stddev: 0.0008976396599317359",
            "extra": "mean: 46.92413627078867 usec\nrounds: 7928"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 18392.428653260547,
            "unit": "iter/sec",
            "range": "stddev: 0.0012658640536497112",
            "extra": "mean: 54.370198675351304 usec\nrounds: 7194"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 42945.12500883426,
            "unit": "iter/sec",
            "range": "stddev: 0.0000097472960294826",
            "extra": "mean: 23.285530075748756 usec\nrounds: 5297"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21277.10186613676,
            "unit": "iter/sec",
            "range": "stddev: 0.001072031780555934",
            "extra": "mean: 46.99888200429845 usec\nrounds: 7744"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14023.526983752243,
            "unit": "iter/sec",
            "range": "stddev: 0.0014757017722284778",
            "extra": "mean: 71.3087371785006 usec\nrounds: 3475"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 43162.359710009834,
            "unit": "iter/sec",
            "range": "stddev: 0.0009131706384604596",
            "extra": "mean: 23.168334787963154 usec\nrounds: 7002"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 33033.39717896954,
            "unit": "iter/sec",
            "range": "stddev: 0.0011741517231344046",
            "extra": "mean: 30.27239355922625 usec\nrounds: 4473"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 42199.74670943224,
            "unit": "iter/sec",
            "range": "stddev: 0.0008375996457225135",
            "extra": "mean: 23.696824696260222 usec\nrounds: 7521"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 45844.05864190019,
            "unit": "iter/sec",
            "range": "stddev: 0.0008548425803300116",
            "extra": "mean: 21.813077411213932 usec\nrounds: 8280"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 12905.631801954973,
            "unit": "iter/sec",
            "range": "stddev: 0.001863039239210254",
            "extra": "mean: 77.48555168360822 usec\nrounds: 5513"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 77873.34909737959,
            "unit": "iter/sec",
            "range": "stddev: 0.000007897240732495504",
            "extra": "mean: 12.841363721875032 usec\nrounds: 7630"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 42984.646442850724,
            "unit": "iter/sec",
            "range": "stddev: 0.0009027185729943556",
            "extra": "mean: 23.26412062803698 usec\nrounds: 6939"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 63615.19192493117,
            "unit": "iter/sec",
            "range": "stddev: 0.000009096443782406321",
            "extra": "mean: 15.719515570746774 usec\nrounds: 6887"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 30396.84127526991,
            "unit": "iter/sec",
            "range": "stddev: 0.0013364902896364184",
            "extra": "mean: 32.89815513869115 usec\nrounds: 8345"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f65ac515c164d197119ca136fbd8f413fffa61fb",
          "message": "Merge pull request #142 from amsdal/release/connections-0.2.8-glue-0.2.3\n\nBump versions: connections 0.2.8, amsdal-glue 0.2.3",
          "timestamp": "2026-11-30T17:54:51+02:00",
          "tree_id": "dad0683e3b70eb3e68f3d26432beeccfe681f0f7",
          "url": "https://github.com/amsdal/amsdal-glue/commit/f65ac515c164d197119ca136fbd8f413fffa61fb"
        },
        "date": 1796054241640,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 34920.91592779505,
            "unit": "iter/sec",
            "range": "stddev: 0.0007073234765667727",
            "extra": "mean: 28.636133200734786 usec\nrounds: 4793"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 9362.012171525563,
            "unit": "iter/sec",
            "range": "stddev: 0.000030349318440856946",
            "extra": "mean: 106.81464429639249 usec\nrounds: 3963"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1013.0080752718964,
            "unit": "iter/sec",
            "range": "stddev: 0.0002417753250539049",
            "extra": "mean: 987.158961918043 usec\nrounds: 575"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 105.36164935994078,
            "unit": "iter/sec",
            "range": "stddev: 0.0018296179707950541",
            "extra": "mean: 9.491119454515742 msec\nrounds: 94"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 13585.120603279052,
            "unit": "iter/sec",
            "range": "stddev: 0.0011227483566039744",
            "extra": "mean: 73.60994644086038 usec\nrounds: 5553"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 17440.685640726,
            "unit": "iter/sec",
            "range": "stddev: 0.0013421190787382526",
            "extra": "mean: 57.33719537177401 usec\nrounds: 5610"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 31813.99785696845,
            "unit": "iter/sec",
            "range": "stddev: 0.001035226501517096",
            "extra": "mean: 31.432704701115163 usec\nrounds: 6013"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 36168.434407932094,
            "unit": "iter/sec",
            "range": "stddev: 0.0007345976333290922",
            "extra": "mean: 27.64841819585893 usec\nrounds: 9704"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 22131.84950743546,
            "unit": "iter/sec",
            "range": "stddev: 0.0009496373568629968",
            "extra": "mean: 45.18375202506406 usec\nrounds: 7083"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 33163.636932975896,
            "unit": "iter/sec",
            "range": "stddev: 0.0008770528987978747",
            "extra": "mean: 30.15350825426692 usec\nrounds: 12706"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 25857.170269830065,
            "unit": "iter/sec",
            "range": "stddev: 0.000989810782529347",
            "extra": "mean: 38.6739921485837 usec\nrounds: 9084"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21640.459362944563,
            "unit": "iter/sec",
            "range": "stddev: 0.0007913885683322455",
            "extra": "mean: 46.209739970322545 usec\nrounds: 8418"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23600.307624169676,
            "unit": "iter/sec",
            "range": "stddev: 0.0008466583404526455",
            "extra": "mean: 42.37232903590945 usec\nrounds: 8188"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 31748.065209470402,
            "unit": "iter/sec",
            "range": "stddev: 0.0007637631607491437",
            "extra": "mean: 31.49798242513693 usec\nrounds: 9351"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 19594.52913212532,
            "unit": "iter/sec",
            "range": "stddev: 0.0010875405125208924",
            "extra": "mean: 51.03465325739803 usec\nrounds: 4559"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 15805.253968009303,
            "unit": "iter/sec",
            "range": "stddev: 0.0010677796367518134",
            "extra": "mean: 63.27010005812336 usec\nrounds: 3881"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 44142.984124385635,
            "unit": "iter/sec",
            "range": "stddev: 0.0008867700111340801",
            "extra": "mean: 22.653656517244293 usec\nrounds: 7329"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 46313.006930612115,
            "unit": "iter/sec",
            "range": "stddev: 0.0008219313380144258",
            "extra": "mean: 21.59220629958745 usec\nrounds: 8229"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 71554.27982178668,
            "unit": "iter/sec",
            "range": "stddev: 0.000008383504650986124",
            "extra": "mean: 13.975404441084493 usec\nrounds: 4380"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 34140.502326969276,
            "unit": "iter/sec",
            "range": "stddev: 0.0011684682676482829",
            "extra": "mean: 29.290723095484463 usec\nrounds: 4801"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18763.32183658216,
            "unit": "iter/sec",
            "range": "stddev: 0.001094554199083013",
            "extra": "mean: 53.29546701322027 usec\nrounds: 6163"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 37197.64454964177,
            "unit": "iter/sec",
            "range": "stddev: 0.001213560740072918",
            "extra": "mean: 26.88342264966426 usec\nrounds: 8167"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 34338.713199890255,
            "unit": "iter/sec",
            "range": "stddev: 0.0010544815342106487",
            "extra": "mean: 29.121650371080182 usec\nrounds: 8053"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 62799.24318320367,
            "unit": "iter/sec",
            "range": "stddev: 0.000008510468507550277",
            "extra": "mean: 15.9237587797469 usec\nrounds: 6900"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 30256.9122551927,
            "unit": "iter/sec",
            "range": "stddev: 0.0011517275130709735",
            "extra": "mean: 33.050299104079265 usec\nrounds: 7788"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "emil.temirov@litslink.com",
            "name": "Emil Temirov",
            "username": "emilt27"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "68b054704adc539f7f6be3f60227dd4246eae5c9",
          "message": "Merge pull request #143 from amsdal/feature/ams-385-negated-conditions-combine\n\nAMS-385: A negated Conditions group keeps its negation when combined with & or |",
          "timestamp": "2026-12-17T15:09:38+02:00",
          "tree_id": "8e6ec94f5c8cc09bd9e861717b10421ae1cf24eb",
          "url": "https://github.com/amsdal/amsdal-glue/commit/68b054704adc539f7f6be3f60227dd4246eae5c9"
        },
        "date": 1797513034656,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 57038.3313117126,
            "unit": "iter/sec",
            "range": "stddev: 0.00001060201658161606",
            "extra": "mean: 17.532069697744713 usec\nrounds: 3413"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8143.133671746615,
            "unit": "iter/sec",
            "range": "stddev: 0.0011961508291941229",
            "extra": "mean: 122.80284719746112 usec\nrounds: 3453"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1024.251603046714,
            "unit": "iter/sec",
            "range": "stddev: 0.00020789841730770722",
            "extra": "mean: 976.3226115784677 usec\nrounds: 588"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 104.79028497683285,
            "unit": "iter/sec",
            "range": "stddev: 0.001875088126568412",
            "extra": "mean: 9.542869362566208 msec\nrounds: 90"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11973.459839704976,
            "unit": "iter/sec",
            "range": "stddev: 0.0015464365983010719",
            "extra": "mean: 83.51804853296603 usec\nrounds: 5145"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 20513.92583163483,
            "unit": "iter/sec",
            "range": "stddev: 0.001356398549987931",
            "extra": "mean: 48.74737328229417 usec\nrounds: 6588"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 55276.25856236275,
            "unit": "iter/sec",
            "range": "stddev: 0.000011350366626909002",
            "extra": "mean: 18.090949460188202 usec\nrounds: 4630"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 26776.819433589048,
            "unit": "iter/sec",
            "range": "stddev: 0.0013572759408724904",
            "extra": "mean: 37.34573489880551 usec\nrounds: 6487"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 21180.3736327602,
            "unit": "iter/sec",
            "range": "stddev: 0.001008418576559034",
            "extra": "mean: 47.213520277719546 usec\nrounds: 5701"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 32164.93955273752,
            "unit": "iter/sec",
            "range": "stddev: 0.0009129783619606305",
            "extra": "mean: 31.089752193079782 usec\nrounds: 12303"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 25155.215881726635,
            "unit": "iter/sec",
            "range": "stddev: 0.0010748779899490198",
            "extra": "mean: 39.75318696137386 usec\nrounds: 7697"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 21105.445869834257,
            "unit": "iter/sec",
            "range": "stddev: 0.0009152633726963007",
            "extra": "mean: 47.381135947916036 usec\nrounds: 7770"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 21025.06271826635,
            "unit": "iter/sec",
            "range": "stddev: 0.001067104580877774",
            "extra": "mean: 47.562283803853326 usec\nrounds: 5866"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 22809.932222432602,
            "unit": "iter/sec",
            "range": "stddev: 0.001279013480698006",
            "extra": "mean: 43.84055113572597 usec\nrounds: 8026"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 28614.566374190374,
            "unit": "iter/sec",
            "range": "stddev: 0.000010191377701805231",
            "extra": "mean: 34.94723585613987 usec\nrounds: 6840"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 13102.067243205844,
            "unit": "iter/sec",
            "range": "stddev: 0.0017086716405548751",
            "extra": "mean: 76.32383359340153 usec\nrounds: 2947"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 43780.19678771687,
            "unit": "iter/sec",
            "range": "stddev: 0.0009173496496034711",
            "extra": "mean: 22.841377457685695 usec\nrounds: 7916"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 31199.43070628098,
            "unit": "iter/sec",
            "range": "stddev: 0.0012464699093509423",
            "extra": "mean: 32.05186688866996 usec\nrounds: 8309"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 38517.7718212678,
            "unit": "iter/sec",
            "range": "stddev: 0.0010972611785297235",
            "extra": "mean: 25.96204174634641 usec\nrounds: 7901"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 38811.72005765935,
            "unit": "iter/sec",
            "range": "stddev: 0.0010243119427320174",
            "extra": "mean: 25.765413089509636 usec\nrounds: 8744"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 11728.191496386067,
            "unit": "iter/sec",
            "range": "stddev: 0.0019971100362868423",
            "extra": "mean: 85.26463780098923 usec\nrounds: 2696"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 39145.11225576154,
            "unit": "iter/sec",
            "range": "stddev: 0.001052301474311436",
            "extra": "mean: 25.545973491309017 usec\nrounds: 7424"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 39307.70686349656,
            "unit": "iter/sec",
            "range": "stddev: 0.0010939234414574295",
            "extra": "mean: 25.44030369089423 usec\nrounds: 7281"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 34789.08909370377,
            "unit": "iter/sec",
            "range": "stddev: 0.0010480322796040853",
            "extra": "mean: 28.744644543768263 usec\nrounds: 6751"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 40967.302869055784,
            "unit": "iter/sec",
            "range": "stddev: 0.001041508936108169",
            "extra": "mean: 24.40971042678378 usec\nrounds: 7912"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "arsen.pidhoretskyi@litslink.com",
            "name": "arsen-ll",
            "username": "arsen-ll"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7935224590c0733609943fa7cf80c206ec734faa",
          "message": "Merge pull request #144 from amsdal/ams-478/stop-keeping-resolved-instances\n\nAMS-478: stop keeping every resolved instance in DependencyContainer",
          "timestamp": "2026-12-21T10:21:08+02:00",
          "tree_id": "550fd4327a973f72e22b72adc650c987d305409b",
          "url": "https://github.com/amsdal/amsdal-glue/commit/7935224590c0733609943fa7cf80c206ec734faa"
        },
        "date": 1797841395121,
        "tool": "pytest",
        "benches": [
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark",
            "value": 58303.505551214876,
            "unit": "iter/sec",
            "range": "stddev: 0.000010247497470408287",
            "extra": "mean: 17.151627342914768 usec\nrounds: 3546"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_100",
            "value": 8323.35429243916,
            "unit": "iter/sec",
            "range": "stddev: 0.0010020048305262803",
            "extra": "mean: 120.14387047159441 usec\nrounds: 2904"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_1000",
            "value": 1027.4944394700424,
            "unit": "iter/sec",
            "range": "stddev: 0.00020508488886884495",
            "extra": "mean: 973.2412766299509 usec\nrounds: 601"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_benchmark_10000",
            "value": 89.5446325865689,
            "unit": "iter/sec",
            "range": "stddev: 0.0019170714728818994",
            "extra": "mean: 11.167615200534012 msec\nrounds: 66"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_insert_multiple_benchmark",
            "value": 11992.280880860915,
            "unit": "iter/sec",
            "range": "stddev: 0.0015003996530113448",
            "extra": "mean: 83.3869728314945 usec\nrounds: 4184"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_update_benchmark",
            "value": 18567.411140515727,
            "unit": "iter/sec",
            "range": "stddev: 0.0012305503243175387",
            "extra": "mean: 53.85780453893822 usec\nrounds: 6189"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_mutations.py::test_delete_benchmark",
            "value": 29201.022787797137,
            "unit": "iter/sec",
            "range": "stddev: 0.0011550520171291873",
            "extra": "mean: 34.24537583039357 usec\nrounds: 4784"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_simple_query_benchmark",
            "value": 34620.41588892592,
            "unit": "iter/sec",
            "range": "stddev: 0.0007550537242982424",
            "extra": "mean: 28.884690559707327 usec\nrounds: 8556"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_join_query_benchmark",
            "value": 24017.99163445741,
            "unit": "iter/sec",
            "range": "stddev: 0.000765733360440881",
            "extra": "mean: 41.635454588357426 usec\nrounds: 7792"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_query_distinct_benchmark",
            "value": 30056.363974197142,
            "unit": "iter/sec",
            "range": "stddev: 0.0008584400157599311",
            "extra": "mean: 33.270824137559764 usec\nrounds: 10937"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_benchmark",
            "value": 29014.364490028533,
            "unit": "iter/sec",
            "range": "stddev: 0.0007763371035467257",
            "extra": "mean: 34.46568682707745 usec\nrounds: 9806"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_filter_conditions_join_benchmark",
            "value": 18766.05096311407,
            "unit": "iter/sec",
            "range": "stddev: 0.0011485920686470348",
            "extra": "mean: 53.28771631098983 usec\nrounds: 8578"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_annotation_benchmark",
            "value": 23267.7671980494,
            "unit": "iter/sec",
            "range": "stddev: 0.0009313180033823828",
            "extra": "mean: 42.97790980493534 usec\nrounds: 7871"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_benchmark",
            "value": 32801.67495927441,
            "unit": "iter/sec",
            "range": "stddev: 0.0007719816046835543",
            "extra": "mean: 30.486248072440517 usec\nrounds: 10934"
          },
          {
            "name": "tests/sql/postgres/unit/test_data_query.py::test_aggregation_join_benchmark",
            "value": 21434.354228196436,
            "unit": "iter/sec",
            "range": "stddev: 0.0010361814559507131",
            "extra": "mean: 46.6540764118063 usec\nrounds: 6525"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_create_schema_benchmark",
            "value": 14973.342343163955,
            "unit": "iter/sec",
            "range": "stddev: 0.0012274225186940234",
            "extra": "mean: 66.7853560735922 usec\nrounds: 3408"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_rename_schema_benchmark",
            "value": 46164.88281031393,
            "unit": "iter/sec",
            "range": "stddev: 0.0008549451050412005",
            "extra": "mean: 21.661486808249514 usec\nrounds: 8044"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_schema_benchmark",
            "value": 80283.41331521004,
            "unit": "iter/sec",
            "range": "stddev: 0.00000909419651980563",
            "extra": "mean: 12.455872996751943 usec\nrounds: 4288"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_property_benchmark",
            "value": 30661.998039971317,
            "unit": "iter/sec",
            "range": "stddev: 0.0011624079753531046",
            "extra": "mean: 32.61366068500784 usec\nrounds: 7742"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_property_benchmark",
            "value": 44248.84962423694,
            "unit": "iter/sec",
            "range": "stddev: 0.0009430522422113578",
            "extra": "mean: 22.599457578943664 usec\nrounds: 7908"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_update_property_benchmark",
            "value": 18032.95760964965,
            "unit": "iter/sec",
            "range": "stddev: 0.0012870348126632226",
            "extra": "mean: 55.45402044670078 usec\nrounds: 6776"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_constraint_benchmark",
            "value": 38537.16190091382,
            "unit": "iter/sec",
            "range": "stddev: 0.0011548570765387229",
            "extra": "mean: 25.948978873202577 usec\nrounds: 8192"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_drop_constraint_benchmark",
            "value": 45331.954904255086,
            "unit": "iter/sec",
            "range": "stddev: 0.0008761979673352647",
            "extra": "mean: 22.05949428194933 usec\nrounds: 8114"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_add_index_benchmark",
            "value": 35202.17055462496,
            "unit": "iter/sec",
            "range": "stddev: 0.0009922263855156289",
            "extra": "mean: 28.407339213593385 usec\nrounds: 7003"
          },
          {
            "name": "tests/sql/postgres/unit/test_schema_mutation.py::test_delete_index_benchmark",
            "value": 34616.18166479877,
            "unit": "iter/sec",
            "range": "stddev: 0.0010686426104786384",
            "extra": "mean: 28.88822371234841 usec\nrounds: 8279"
          }
        ]
      }
    ]
  }
}