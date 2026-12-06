-- Custom SQL migration file, put your code below! --
UPDATE "sentencing_proposal_comments" AS comment
SET "proposal_id" = mapping.new_id
FROM (VALUES
  ('liu-ren', '1'),
  ('major', '2'),
  ('zhao-bing', '3'),
  ('rumor', '4')
) AS mapping(old_id, new_id)
WHERE comment."proposal_id" = mapping.old_id;
